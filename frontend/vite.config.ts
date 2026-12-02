import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { releaseNotesFor } from "./src/features/whatsNew/releaseNotes";

function buildContextFile(name: string): string {
  const file = [resolve(process.cwd(), "..", name), resolve(process.cwd(), name)].find(existsSync);
  if (!file) throw new Error(`${name} is missing from the build context`);
  return readFileSync(file, "utf8");
}
const appVersion = buildContextFile("version.txt").trim();
const releaseNotes = releaseNotesFor(buildContextFile("CHANGELOG.md"), appVersion);

export default defineConfig({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __RELEASE_NOTES__: JSON.stringify(releaseNotes),
  },
  server: {
    proxy: {
      "/api": localAPIProxy(),
      "/health": localAPIProxy(),
    },
  },
});

function localAPIProxy() {
  return {
    target: "http://localhost:8080",
    changeOrigin: true,
    configure(proxy: {
      on: (
        event: string,
        listener: (request: { setHeader: (name: string, value: string) => void }) => void,
      ) => void;
    }) {
      proxy.on("proxyReq", (request) => request.setHeader("Origin", "http://localhost:8080"));
    },
  };
}
