export const statsRanges = ["all", "7d", "30d", "1y"] as const;
export type StatsRange = (typeof statsRanges)[number];
export const statsRangeOptions = [
  { value: "all", label: "All time" },
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "1y", label: "Year" },
];

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? "" : "s"}`;

/** Spells watch time out the way people say it: "2 months 4 days 7 h"; a month is 30 days. */
export function formatWatchTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  if (hours === 0) return `${Math.max(0, Math.round(minutes))} min`;
  const months = Math.floor(hours / 720);
  const days = Math.floor((hours % 720) / 24);
  const rest = hours % 24;
  return [months && plural(months, "month"), days && plural(days, "day"), rest && `${rest} h`]
    .filter(Boolean)
    .join(" ");
}
