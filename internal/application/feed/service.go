package feed

import (
	"context"
	"errors"
	"fmt"
	"time"
)

type Item struct {
	ID            string    `json:"id"`
	UserID        string    `json:"user_id"`
	DisplayName   string    `json:"display_name"`
	Kind          string    `json:"kind"`
	Title         string    `json:"title"`
	MediaType     string    `json:"media_type,omitempty"`
	TMDBID        int       `json:"tmdb_id,omitempty"`
	ArtworkPath   string    `json:"artwork_path,omitempty"`
	Rating        *int      `json:"rating,omitempty"`
	Count         int       `json:"count,omitempty"`
	SeasonNumber  *int      `json:"season_number,omitempty"`
	EpisodeNumber *int      `json:"episode_number,omitempty"`
	EpisodeName   string    `json:"episode_name,omitempty"`
	OccurredAt    time.Time `json:"occurred_at"`
}

type Page struct {
	Items      []Item  `json:"items"`
	NextCursor *string `json:"next_cursor"`
}

type Repository interface {
	List(context.Context, string, int) (Page, error)
}
type userRepository interface {
	ListUser(context.Context, string, string, int) (Page, error)
}
type Service struct{ repository Repository }

func NewService(repository Repository) *Service { return &Service{repository: repository} }
func (service *Service) List(ctx context.Context, cursor string, limit int) (Page, error) {
	if limit <= 0 {
		limit = 30
	}
	if limit > 100 {
		return Page{}, fmt.Errorf("limit must not exceed 100")
	}
	return service.repository.List(ctx, cursor, limit)
}

func (service *Service) ListUser(ctx context.Context, userID, cursor string, limit int) (Page, error) {
	if userID == "" {
		return Page{}, fmt.Errorf("user is required")
	}
	if limit <= 0 {
		limit = 30
	}
	if limit > 100 {
		return Page{}, fmt.Errorf("limit must not exceed 100")
	}
	repo, ok := service.repository.(userRepository)
	if !ok {
		return Page{}, fmt.Errorf("user feed is not configured")
	}
	return repo.ListUser(ctx, userID, cursor, limit)
}

// Stats is a user's watch totals; minutes count every play, rewatches included.
type Stats struct {
	UserID         string `json:"user_id"`
	DisplayName    string `json:"display_name"`
	Episodes       int    `json:"episodes"`
	Movies         int    `json:"movies"`
	EpisodeMinutes int    `json:"episode_minutes"`
	MovieMinutes   int    `json:"movie_minutes"`
}

var ErrInvalidStatsRange = errors.New("range must be one of all, 7d, 30d, 1y")

type statsRepository interface {
	// UserStats and RankStats count plays watched at or after since; the zero time means all time.
	UserStats(ctx context.Context, userID string, since time.Time) (Stats, error)
	RankStats(ctx context.Context, viewerID string, since time.Time) ([]Stats, error)
}

func statsSince(name string, now time.Time) (time.Time, error) {
	days := map[string]int{"": 0, "all": 0, "7d": 7, "30d": 30, "1y": 365}
	count, ok := days[name]
	if !ok {
		return time.Time{}, ErrInvalidStatsRange
	}
	if count == 0 {
		return time.Time{}, nil
	}
	return now.UTC().AddDate(0, 0, -count), nil
}

func (service *Service) statsSource(name string) (statsRepository, time.Time, error) {
	since, err := statsSince(name, time.Now())
	if err != nil {
		return nil, since, err
	}
	repo, ok := service.repository.(statsRepository)
	if !ok {
		return nil, since, fmt.Errorf("stats are not configured")
	}
	return repo, since, nil
}

func (service *Service) UserStats(ctx context.Context, userID, rangeName string) (Stats, error) {
	repo, since, err := service.statsSource(rangeName)
	if err != nil {
		return Stats{}, err
	}
	return repo.UserStats(ctx, userID, since)
}

// Ranking lists the viewer and every user sharing activity with the instance, most time watched first.
func (service *Service) Ranking(ctx context.Context, viewerID, rangeName string) ([]Stats, error) {
	repo, since, err := service.statsSource(rangeName)
	if err != nil {
		return nil, err
	}
	return repo.RankStats(ctx, viewerID, since)
}
