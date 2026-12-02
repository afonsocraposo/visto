package httpserver_test

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"reflect"
	"testing"
	"time"

	"github.com/afonsocosta/visto/internal/application/auth"
	"github.com/afonsocosta/visto/internal/application/feed"
	"github.com/afonsocosta/visto/internal/application/profile"
	"github.com/afonsocosta/visto/internal/infrastructure/sqlite"
	httpserver "github.com/afonsocosta/visto/internal/presentation/http"
)

func TestStats_TotalsRangesFallbackAndPrivacy(t *testing.T) {
	ctx := context.Background()
	store, err := sqlite.Open(ctx, filepath.Join(t.TempDir(), "visto.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer store.Close()
	stamp := "2026-01-01T00:00:00Z"
	recent := time.Now().UTC().Add(-24 * time.Hour).Format(time.RFC3339Nano)
	old := "2020-01-01T00:00:00Z"
	seed := []string{
		`INSERT INTO users(id,username,display_name,password_hash,role,created_at,updated_at) VALUES(1,'viewer','Viewer','h','user','` + stamp + `','` + stamp + `'),(2,'sharer','Sharer','h','user','` + stamp + `','` + stamp + `'),(3,'hidden','Hidden','h','user','` + stamp + `','` + stamp + `')`,
		// The viewer is private but must still see their own stats and ranking row.
		`INSERT INTO user_settings(user_id,activity_visibility,created_at,updated_at) VALUES(1,'private','` + stamp + `','` + stamp + `'),(2,'instance','` + stamp + `','` + stamp + `'),(3,'private','` + stamp + `','` + stamp + `')`,
		`INSERT INTO media(id,media_type,tmdb_id,title,raw_metadata,metadata_updated_at,created_at) VALUES('tv:1','tv',1,'Show',NULL,'` + stamp + `','` + stamp + `'),('movie:10','movie',10,'Timed','{"runtime":120}','` + stamp + `','` + stamp + `'),('movie:11','movie',11,'Untimed',NULL,'` + stamp + `','` + stamp + `')`,
		`INSERT INTO seasons(id,show_id,season_number) VALUES('tv:1:season:1','tv:1',1)`,
		// e2 has no runtime, so it falls back to the show's average of 40 and 60.
		`INSERT INTO episodes(id,show_id,season_id,season_number,episode_number,runtime) VALUES('e1','tv:1','tv:1:season:1',1,1,40),('e2','tv:1','tv:1:season:1',1,2,NULL),('e3','tv:1','tv:1:season:1',1,3,60)`,
		`INSERT INTO plays(user_id,episode_id,media_id,watched_at,created_at) VALUES
			(1,'e1',NULL,'` + old + `','` + stamp + `'),(1,'e1',NULL,'` + recent + `','` + stamp + `'),(1,'e2',NULL,'` + recent + `','` + stamp + `'),
			(1,NULL,'movie:10','` + recent + `','` + stamp + `'),(1,NULL,'movie:11','` + recent + `','` + stamp + `'),
			(2,NULL,'movie:10','` + recent + `','` + stamp + `'),
			(3,'e3',NULL,'` + recent + `','` + stamp + `')`,
	}
	for _, statement := range seed {
		if _, err := store.DB.Exec(statement); err != nil {
			t.Fatalf("%s: %v", statement, err)
		}
	}
	hash := sha256.Sum256([]byte("viewer-session"))
	if _, err := store.DB.Exec(`INSERT INTO sessions(user_id,token_hash,expires_at,created_at) VALUES(1,?,'2099-01-01T00:00:00Z',?)`, hex.EncodeToString(hash[:]), stamp); err != nil {
		t.Fatal(err)
	}
	handler := httpserver.New(auth.NewService(store), nil, "", nil, nil, profile.NewService(store), feed.NewService(store), nil, nil).Handler()
	get := func(path string, want int, into any) {
		t.Helper()
		request := httptest.NewRequest(http.MethodGet, path, nil)
		request.AddCookie(&http.Cookie{Name: "visto_session", Value: "viewer-session"})
		response := httptest.NewRecorder()
		handler.ServeHTTP(response, request)
		if response.Code != want {
			t.Fatalf("GET %s = %d %s, want %d", path, response.Code, response.Body.String(), want)
		}
		if into != nil {
			if err := json.Unmarshal(response.Body.Bytes(), into); err != nil {
				t.Fatalf("decode %s: %v", path, err)
			}
		}
	}
	viewer := func(episodes, movies, episodeMinutes, movieMinutes int) feed.Stats {
		return feed.Stats{UserID: "1", DisplayName: "Viewer", Episodes: episodes, Movies: movies, EpisodeMinutes: episodeMinutes, MovieMinutes: movieMinutes}
	}

	var mine feed.Stats
	get("/api/v1/profile/stats", http.StatusOK, &mine)
	if want := viewer(3, 2, 40+40+50, 120); mine != want {
		t.Fatalf("all-time stats = %+v, want %+v", mine, want)
	}
	get("/api/v1/profile/stats?range=7d", http.StatusOK, &mine)
	if want := viewer(2, 2, 40+50, 120); mine != want {
		t.Fatalf("7-day stats = %+v, want %+v", mine, want)
	}
	get("/api/v1/profile/stats?range=forever", http.StatusBadRequest, nil)

	var ranking []feed.Stats
	get("/api/v1/community/stats?range=30d", http.StatusOK, &ranking)
	want := []feed.Stats{viewer(2, 2, 90, 120), {UserID: "2", DisplayName: "Sharer", Movies: 1, MovieMinutes: 120}}
	if !reflect.DeepEqual(ranking, want) {
		t.Fatalf("ranking = %+v, want %+v", ranking, want)
	}

	var sharer feed.Stats
	get("/api/v1/community/users/2/stats", http.StatusOK, &sharer)
	if sharer.MovieMinutes != 120 || sharer.Movies != 1 {
		t.Fatalf("sharer stats = %+v", sharer)
	}
	get("/api/v1/community/users/3/stats", http.StatusForbidden, nil)
	get("/api/v1/community/users/9/stats", http.StatusNotFound, nil)
}
