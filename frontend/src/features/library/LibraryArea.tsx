import { useState } from "react";
import { Group, Title } from "@mantine/core";
import { SectionTabs } from "../../components/SectionTabs";
import { readStoredChoice, writeStoredChoice } from "../../lib/browserStorage";
import { StatsPanel } from "../stats/StatsPanel";
import { AccountAvatar } from "../../components/AccountAvatar";
import { RouteLink } from "../../components/RouteLink";
import { LibraryPanel } from "./Library";
import type { LibraryStatus, MediaDetailTarget, User } from "../../types";
import type { LibraryMediaFilter } from "./mediaFilter";

/** Library is the main surface; account settings open from the avatar in its header. */
export function LibraryArea({
  user,
  onOpenSettings,
  onOpenDetail,
  onOpenList,
}: {
  user: User;
  onOpenSettings: () => void;
  onOpenDetail?: (target: MediaDetailTarget) => void;
  onOpenList?: (status: LibraryStatus, mediaFilter: LibraryMediaFilter) => void;
}) {
  const tabKey = `visto:tab:${user.id}:profile`;
  const [section, setSection] = useState(() =>
    readStoredChoice("session", tabKey, ["library", "stats"] as const, "library"),
  );
  const avatar = (
    <RouteLink
      href="/settings"
      className="library-account-button"
      aria-label="Account and settings"
      onOpen={onOpenSettings}
    >
      <AccountAvatar name={user.name} size={36} />
    </RouteLink>
  );
  const tabs = (
    <SectionTabs
      label="Profile sections"
      value={section}
      onChange={(next) => {
        setSection(next);
        writeStoredChoice("session", tabKey, next);
      }}
      options={[
        { value: "library", label: "Library" },
        { value: "stats", label: "Stats" },
      ]}
    />
  );
  if (section === "stats")
    return (
      <>
        <Group className="page-heading" justify="space-between" align="center" wrap="nowrap">
          <Title order={1}>Library</Title>
          {avatar}
        </Group>
        {tabs}
        <div key="stats" className="section-panel">
          <StatsPanel />
        </div>
      </>
    );
  return (
    <LibraryPanel
      onOpenDetail={onOpenDetail}
      onOpenList={onOpenList}
      headerAction={avatar}
      tabs={tabs}
    />
  );
}
