import { useEffect, useState } from "react";
import { Button, List, Modal, Stack, Text, Title } from "@mantine/core";
import { readStoredText, writeStoredChoice } from "../../lib/browserStorage";
import { releaseLine } from "./releaseNotes";

const seenKey = "visto:seen-release";

/**
 * Shows the current minor release's changelog once per browser. A first visit only records the
 * release, so new users are not greeted with a changelog.
 */
export function WhatsNewDialog() {
  const line = releaseLine(__APP_VERSION__);
  const [opened, setOpened] = useState(() => {
    const seen = readStoredText("local", seenKey);
    return seen !== null && seen !== line && __RELEASE_NOTES__.length > 0;
  });
  useEffect(() => {
    if (!opened) writeStoredChoice("local", seenKey, line);
  }, [opened, line]);
  const showVersions = __RELEASE_NOTES__.length > 1;

  return (
    <Modal
      opened={opened}
      onClose={() => setOpened(false)}
      title={`What's new in Visto ${line}`}
      centered
    >
      <Stack gap="lg">
        {__RELEASE_NOTES__.map((release) => (
          <Stack key={release.version} gap="sm">
            {showVersions && <Text className="section-kicker">Version {release.version}</Text>}
            {release.sections.map((section) => (
              <div key={section.title}>
                <Title order={3} size="h5" mb={4}>
                  {section.title}
                </Title>
                <List size="sm" spacing={4}>
                  {section.items.map((item) => (
                    <List.Item key={item}>{item}</List.Item>
                  ))}
                </List>
              </div>
            ))}
          </Stack>
        ))}
        <Button onClick={() => setOpened(false)}>Got it</Button>
      </Stack>
    </Modal>
  );
}
