import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { App } from "./app/App";
import { readStoredText, writeStoredChoice } from "./lib/browserStorage";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";
import "./styles.css";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, staleTime: 60_000 } },
});
// A tab opened before a deploy asks for build files that no longer exist; reload once to get
// the new build instead of showing an error screen.
window.addEventListener("vite:preloadError", (event) => {
  const key = "visto:reloaded-for-build";
  // At most one reload per 10 seconds, so a build file that is truly missing cannot loop.
  if (Date.now() - Number(readStoredText("session", key)) < 10_000) return;
  writeStoredChoice("session", key, String(Date.now()));
  event.preventDefault();
  location.reload();
});
if ("serviceWorker" in navigator)
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js"));
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
