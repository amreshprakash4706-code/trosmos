import { Component, Suspense, lazy, type ReactNode } from "react";
import { APP_BY_ID } from "@/lib/trosmos/catalog";

/**
 * Code-split app host (A16/W5.2). Every app is a lazy chunk loaded on
 * first open instead of one 600 KB+ client bundle; Utilities' 15 small
 * apps share one chunk via named-export adapters. Each window gets an
 * error boundary + Suspense boundary so a failed chunk or a crashed app
 * degrades to a per-window reload prompt, never a blank desktop.
 */

type Payload = { path?: string; noteId?: string; taskId?: string; eventId?: string };
type AppProps = { payload?: Payload };

const FilesApp = lazy(() => import("./Files").then((m) => ({ default: m.FilesApp })));
const EditorApp = lazy(() => import("./Editor").then((m) => ({ default: m.EditorApp })));
const TerminalApp = lazy(() => import("./Terminal").then((m) => ({ default: m.TerminalApp })));
const NotesApp = lazy(() => import("./Notes").then((m) => ({ default: m.NotesApp })));
const TasksApp = lazy(() => import("./Tasks").then((m) => ({ default: m.TasksApp })));
const CalendarApp = lazy(() => import("./Calendar").then((m) => ({ default: m.CalendarApp })));
const SettingsApp = lazy(() => import("./Settings").then((m) => ({ default: m.SettingsApp })));
const AiApp = lazy(() => import("./Ai").then((m) => ({ default: m.AiApp })));

const util = (key: string) =>
  lazy(() =>
    import("./Utilities").then((m) => ({
      default: (m as unknown as Record<string, React.ComponentType<AppProps>>)[key] as React.ComponentType<AppProps>,
    })),
  );
const CalculatorApp = util("CalculatorApp");
const ClockApp = util("ClockApp");
const ClipboardApp = util("ClipboardApp");
const HelpApp = util("HelpApp");
const PhotosApp = util("PhotosApp");
const ViewerApp = util("ViewerApp");
const ArchiveApp = util("ArchiveApp");
const MediaApp = util("MediaApp");
const BrowserApp = util("BrowserApp");
const SearchApp = util("SearchApp");
const MonitorApp = util("MonitorApp");
const ActivityApp = util("ActivityApp");
const WorkspacesApp = util("WorkspacesApp");
const AppsLibrary = util("AppsLibrary");
const DeveloperApp = util("DeveloperApp");

class AppErrorBoundary extends Component<
  { appId: string; windowId: string; children: ReactNode },
  { error: string | null; attempt: number }
> {
  state = { error: null as string | null, attempt: 0 };

  static getDerivedStateFromError(err: unknown): { error: string } {
    return { error: err instanceof Error ? err.message : "This app crashed." };
  }

  componentDidCatch(err: unknown) {
    // No message bodies or file contents are logged — counts only.
    console.error(`[trosmos] app ${this.props.appId} crashed`, err instanceof Error ? err.name : "unknown");
  }

  render() {
    if (!this.state.error) {
      // Keying by attempt forces a fresh subtree (and lazy retry) on reload.
      return <div key={this.state.attempt} className="min-h-0 flex-1 overflow-hidden bg-scrim">{this.props.children}</div>;
    }
    return (
      <div className="grid h-full place-items-center p-6 text-center" role="alert">
        <div className="max-w-sm space-y-3">
          <p className="font-display text-lg">{APP_BY_ID[this.props.appId]?.name ?? "App"} stopped working</p>
          <p className="text-sm text-muted">
            Your other windows and data are unaffected. Reloading the app usually fixes a stale build.
          </p>
          <button
            type="button"
            className="cursor-pointer rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white"
            onClick={() => this.setState((s) => ({ error: null, attempt: s.attempt + 1 }))}
          >
            Reload app
          </button>
          <p className="text-xs text-faint">{this.state.error}</p>
        </div>
      </div>
    );
  }
}

function LoadingApp({ appId }: { appId: string }) {
  return (
    <div className="grid h-full place-items-center p-6 text-center" aria-busy="true">
      <div className="space-y-2">
        <p className="text-sm text-muted">Opening {APP_BY_ID[appId]?.name ?? "app"}…</p>
        <div className="mx-auto h-1 w-28 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[var(--accent)]" />
        </div>
      </div>
    </div>
  );
}

export function AppHost({
  appId,
  windowId,
  payload,
}: {
  appId: string;
  windowId: string;
  payload?: Payload;
}) {
  const inner = (() => {
    switch (appId) {
      case "files":
        return <FilesApp payload={payload} />;
      case "editor":
        return <EditorApp payload={payload} />;
      case "terminal":
        return <TerminalApp />;
      case "notes":
        return <NotesApp payload={payload} />;
      case "tasks":
        return <TasksApp payload={payload} />;
      case "calendar":
        return <CalendarApp payload={payload} />;
      case "settings":
        return <SettingsApp />;
      case "ai":
        return <AiApp />;
      case "calculator":
        return <CalculatorApp />;
      case "clock":
        return <ClockApp />;
      case "clipboard":
        return <ClipboardApp />;
      case "help":
        return <HelpApp />;
      case "photos":
        return <PhotosApp payload={payload} />;
      case "viewer":
        return <ViewerApp payload={payload} />;
      case "archive":
        return <ArchiveApp payload={payload} />;
      case "media":
        return <MediaApp payload={payload} />;
      case "browser":
        return <BrowserApp />;
      case "search":
        return <SearchApp />;
      case "monitor":
        return <MonitorApp />;
      case "activity":
        return <ActivityApp />;
      case "workspaces":
        return <WorkspacesApp />;
      case "apps":
        return <AppsLibrary />;
      case "developer":
        return <DeveloperApp />;
      default:
        return (
          <div className="grid h-full place-items-center text-sm text-muted">
            Unknown application {APP_BY_ID[appId]?.name || appId}
          </div>
        );
    }
  })();

  return (
    <AppErrorBoundary appId={appId} windowId={windowId} key={`${appId}:${windowId}`}>
      <Suspense fallback={<LoadingApp appId={appId} />}>{inner}</Suspense>
    </AppErrorBoundary>
  );
}
