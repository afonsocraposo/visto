/// <reference types="vite/client" />
declare const __APP_VERSION__: string;
declare const __RELEASE_NOTES__: import("./features/whatsNew/releaseNotes").ReleaseNotes;

declare module "@tanstack/history" {
  interface HistoryState {
    vistoOpenedInApp?: boolean;
  }
}
