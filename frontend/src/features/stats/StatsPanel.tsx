import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Paper, SegmentedControl, Skeleton, Text, UnstyledButton } from "@mantine/core";
import { AccountAvatar } from "../../components/AccountAvatar";
import { QueryError } from "../../components/QueryError";
import { useSessionUserID, useUserQueryKey } from "../auth/SessionContext";
import { api } from "../../lib/api";
import { readStoredChoice, writeStoredChoice } from "../../lib/browserStorage";
import type { WatchStats } from "../../generated/models";
import { formatWatchTime, statsRangeOptions, statsRanges, type StatsRange } from "./watchTime";

/** Lets UserProfilePage open on Stats when a ranking row is tapped. */
export const profileSectionKey = "visto:profile-section";

function useStatsRange() {
  const key = `visto:stats-range:${useSessionUserID()}`;
  const [range, setRange] = useState<StatsRange>(() =>
    readStoredChoice("local", key, statsRanges, "all"),
  );
  const control = (
    <SegmentedControl
      className="stats-range"
      fullWidth
      aria-label="Stats time range"
      value={range}
      onChange={(next) => {
        setRange(next as StatsRange);
        writeStoredChoice("local", key, next);
      }}
      data={statsRangeOptions}
    />
  );
  return [range, control] as const;
}

function Bar({ value, max }: { value: number; max: number }) {
  return (
    <span className="stats-bar" aria-hidden="true">
      <span style={{ width: `${max > 0 ? (value / max) * 100 : 0}%` }} />
    </span>
  );
}

const kinds = [
  { label: "TV time", minutes: "episode_minutes", count: "episodes", unit: "episode" },
  { label: "Movie time", minutes: "movie_minutes", count: "movies", unit: "movie" },
] as const;

/** Your watch totals, or yours beside another user's when `userID` is given. */
export function StatsPanel({ userID, name }: { userID?: string; name?: string }) {
  const userQueryKey = useUserQueryKey();
  const [range, rangeControl] = useStatsRange();
  const mine = useQuery({
    queryKey: userQueryKey("stats", range),
    queryFn: () =>
      api.get<WatchStats>(`/api/v1/profile/stats?range=${range}`, "Stats are unavailable."),
    placeholderData: keepPreviousData,
    refetchOnMount: "always",
  });
  const theirs = useQuery({
    queryKey: userQueryKey("community-stats", userID, range),
    enabled: userID !== undefined,
    queryFn: () =>
      api.get<WatchStats>(
        `/api/v1/community/users/${encodeURIComponent(userID!)}/stats?range=${range}`,
        "Stats are unavailable.",
      ),
    placeholderData: keepPreviousData,
    refetchOnMount: "always",
  });
  const queries = userID ? [mine, theirs] : [mine];

  return (
    <div className="stats-panel">
      {rangeControl}
      {queries.some((query) => query.isError) ? (
        <QueryError
          message="Could not load these stats."
          onRetry={() => Promise.all(queries.map((query) => query.refetch()))}
        />
      ) : queries.some((query) => !query.data) ? (
        kinds.map((kind) => <Skeleton key={kind.label} height={140} radius="lg" />)
      ) : (
        kinds.map((kind) => {
          const me = mine.data![kind.minutes];
          const other = theirs.data?.[kind.minutes];
          return (
            <Paper key={kind.label} className="stats-card" withBorder radius="lg">
              <Text className="section-kicker">{kind.label}</Text>
              {other === undefined ? (
                <>
                  <p className="stats-time">{formatWatchTime(me)}</p>
                  <Text c="dimmed">
                    {mine.data![kind.count].toLocaleString()} {kind.unit}
                    {mine.data![kind.count] === 1 ? "" : "s"}
                  </Text>
                </>
              ) : (
                <>
                  {[
                    { who: name ?? "Them", minutes: other },
                    { who: "You", minutes: me },
                  ].map((row) => (
                    <div key={row.who} className="stats-compare-row">
                      <span className="stats-compare-name">{row.who}</span>
                      <span className="stats-compare-time">{formatWatchTime(row.minutes)}</span>
                      <Bar value={row.minutes} max={Math.max(me, other)} />
                    </div>
                  ))}
                  <Text c="dimmed" size="sm">
                    {theirs.data![kind.count].toLocaleString()} vs{" "}
                    {mine.data![kind.count].toLocaleString()} {kind.unit}s
                  </Text>
                </>
              )}
            </Paper>
          );
        })
      )}
    </div>
  );
}

/** Everyone sharing with the instance, plus you, by total time watched. */
export function RankingPanel({ onOpenUser }: { onOpenUser?: (userID: string) => void }) {
  const userQueryKey = useUserQueryKey();
  const myID = useSessionUserID();
  const [range, rangeControl] = useStatsRange();
  const ranking = useQuery({
    queryKey: userQueryKey("ranking", range),
    queryFn: () =>
      api.get<WatchStats[]>(`/api/v1/community/stats?range=${range}`, "Ranking is unavailable."),
    placeholderData: keepPreviousData,
    refetchOnMount: "always",
  });
  const total = (row: WatchStats) => row.episode_minutes + row.movie_minutes;
  const top = ranking.data?.length ? total(ranking.data[0]) : 0;

  return (
    <div className="stats-panel">
      {rangeControl}
      {ranking.isError && (
        <QueryError message="Could not load the ranking." onRetry={() => ranking.refetch()} />
      )}
      {ranking.isPending &&
        Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} height={72} radius="lg" />)}
      {ranking.data && (
        <ol className="ranking-list">
          {ranking.data.map((row, index) => {
            const me = row.user_id === myID;
            const content = (
              <>
                <span className="ranking-place">{index + 1}</span>
                <AccountAvatar name={row.display_name} size={36} />
                <span className="ranking-main">
                  <span className="ranking-name">{me ? "You" : row.display_name}</span>
                  <Bar value={total(row)} max={top} />
                  <Text component="span" c="dimmed" size="sm">
                    {row.episodes.toLocaleString()} episode{row.episodes === 1 ? "" : "s"} ·{" "}
                    {row.movies.toLocaleString()} movie{row.movies === 1 ? "" : "s"}
                  </Text>
                </span>
                <span className="ranking-time">{formatWatchTime(total(row))}</span>
              </>
            );
            return (
              <li key={row.user_id}>
                {me ? (
                  <div className="ranking-row" data-me>
                    {content}
                  </div>
                ) : (
                  <UnstyledButton
                    className="ranking-row"
                    onClick={() => {
                      writeStoredChoice("session", profileSectionKey, "stats");
                      onOpenUser?.(row.user_id);
                    }}
                  >
                    {content}
                  </UnstyledButton>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
