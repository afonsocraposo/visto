package sqlite

import (
	"context"
	"fmt"
	"time"

	"github.com/afonsocosta/visto/internal/application/feed"
)

// statsQuery sums each user's plays. An episode without a runtime falls back to its show's
// average episode runtime; a movie without stored metadata counts 0 minutes.
const statsQuery = `SELECT u.id,u.display_name,COUNT(p.episode_id),COUNT(p.media_id),
	COALESCE(SUM(CASE WHEN p.episode_id IS NOT NULL THEN COALESCE(NULLIF(e.runtime,0),
		(SELECT CAST(AVG(o.runtime) AS INTEGER) FROM episodes o WHERE o.show_id=e.show_id AND o.runtime>0)) END),0) AS episode_minutes,
	COALESCE(SUM(CASE WHEN json_valid(m.raw_metadata) THEN json_extract(m.raw_metadata,'$.runtime') END),0) AS movie_minutes
	FROM users u
	LEFT JOIN user_settings settings ON settings.user_id=u.id
	LEFT JOIN plays p ON p.user_id=u.id AND p.watched_at>=?
	LEFT JOIN episodes e ON e.id=p.episode_id
	LEFT JOIN media m ON m.id=p.media_id
	WHERE `

func (store *Store) UserStats(ctx context.Context, userID string, since time.Time) (feed.Stats, error) {
	stats, err := store.queryStats(ctx, statsQuery+`u.id=? GROUP BY u.id`, statsSince(since), userID)
	if err != nil || len(stats) == 0 {
		return feed.Stats{UserID: userID}, err
	}
	return stats[0], nil
}

// shortcut: sums every sharing user's plays per request (~1.3 s at 1M plays); cache it if an instance gets that large.
func (store *Store) RankStats(ctx context.Context, viewerID string, since time.Time) ([]feed.Stats, error) {
	return store.queryStats(ctx, statsQuery+`u.id=? OR settings.activity_visibility='instance'
		GROUP BY u.id ORDER BY episode_minutes+movie_minutes DESC,u.display_name COLLATE NOCASE,u.id`, statsSince(since), viewerID)
}

// statsSince formats the lower bound; the empty string sorts before every stored watched_at.
func statsSince(since time.Time) string {
	if since.IsZero() {
		return ""
	}
	return since.UTC().Format(time.RFC3339Nano)
}

func (store *Store) queryStats(ctx context.Context, query string, arguments ...any) ([]feed.Stats, error) {
	rows, err := store.DB.QueryContext(ctx, query, arguments...)
	if err != nil {
		return nil, fmt.Errorf("query stats: %w", err)
	}
	defer rows.Close()
	stats := []feed.Stats{}
	for rows.Next() {
		var item feed.Stats
		if err := rows.Scan(&item.UserID, &item.DisplayName, &item.Episodes, &item.Movies, &item.EpisodeMinutes, &item.MovieMinutes); err != nil {
			return nil, fmt.Errorf("scan stats: %w", err)
		}
		stats = append(stats, item)
	}
	return stats, rows.Err()
}
