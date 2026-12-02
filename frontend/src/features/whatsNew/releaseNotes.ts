export type ReleaseNotes = Array<{
  version: string;
  sections: Array<{ title: string; items: string[] }>;
}>;

/** "0.29.2" → "0.29": the dialog shows once per minor or major release, never for patches alone. */
export const releaseLine = (version: string) => version.split(".").slice(0, 2).join(".");

/** Turns a release-please bullet into plain text, dropping the PR and commit links. */
function cleanItem(line: string): string {
  const text = line
    .replace(/^[*-]\s+/, "")
    .replace(/\s*\(\[[^\]]*\]\([^)]*\)\)/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .trim();
  return text.charAt(0).toLocaleUpperCase() + text.slice(1);
}

/** Every CHANGELOG.md release in `version`'s major.minor line, newest first, empty sections left out. */
export function releaseNotesFor(changelog: string, version: string): ReleaseNotes {
  const line = releaseLine(version);
  const releases: ReleaseNotes = [];
  for (const block of changelog.split(/^## /m).slice(1)) {
    const release = block.match(/^\[?(\d+\.\d+\.\d+)/)?.[1];
    if (!release || releaseLine(release) !== line) continue;
    const sections = block
      .split(/^### /m)
      .slice(1)
      .map((section) => {
        const [title, ...lines] = section.split("\n");
        return {
          title: title.trim(),
          items: lines.filter((text) => /^[*-]\s/.test(text)).map(cleanItem),
        };
      })
      .filter((section) => section.items.length > 0);
    if (sections.length > 0) releases.push({ version: release, sections });
  }
  return releases;
}
