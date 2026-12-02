package httpserver_test

import (
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"

	httpserver "github.com/afonsocosta/visto/internal/presentation/http"
)

func TestSinglePageApp_GivenADeploy_WhenOldOrCurrentFilesAreRequested_ThenCachingKeepsTheAppLoadable(t *testing.T) {
	web := t.TempDir()
	if err := os.MkdirAll(filepath.Join(web, "assets"), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(web, "index.html"), []byte("<html>shell</html>"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(web, "assets", "index-new.js"), []byte("console.log(1)"), 0o644); err != nil {
		t.Fatal(err)
	}
	handler := httpserver.New(nil, nil, web, nil, nil, nil, nil, nil, nil).Handler()
	get := func(path string) *httptest.ResponseRecorder {
		response := httptest.NewRecorder()
		handler.ServeHTTP(response, httptest.NewRequest(http.MethodGet, path, nil))
		return response
	}

	if shell := get("/profile"); shell.Code != http.StatusOK || shell.Header().Get("Cache-Control") != "no-cache" || !strings.Contains(shell.Body.String(), "shell") {
		t.Fatalf("app route = %d %q %q", shell.Code, shell.Header().Get("Cache-Control"), shell.Body.String())
	}
	if asset := get("/assets/index-new.js"); asset.Code != http.StatusOK || !strings.Contains(asset.Header().Get("Cache-Control"), "immutable") {
		t.Fatalf("current asset = %d %q", asset.Code, asset.Header().Get("Cache-Control"))
	}
	if old := get("/assets/index-old.js"); old.Code != http.StatusNotFound || strings.Contains(old.Body.String(), "shell") {
		t.Fatalf("removed asset = %d %q, want 404 without the shell", old.Code, old.Body.String())
	}
}
