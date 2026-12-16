import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { HomeGate } from "@/os/HomeGate";
import { Wallpaper } from "@/os/Wallpaper";
import { TrosmosMark } from "@/os/Logo";
import { decode, resolveShareFn } from "@/lib/trosmos/api";
import { classifyViewer, safeBlobMime } from "@/lib/trosmos/viewer";
import type { VfsNode } from "@/lib/trosmos/types";
import { Empty, GhostBtn, errMsg } from "@/apps/ui";

export const Route = createFileRoute("/share/$token")({ component: SharePage });

type ShareFile = {
  path: string;
  name?: string;
  content: string;
  encoding?: "utf8" | "base64";
  mimeType?: string | null;
};

type ShareOut = {
  grant: { id: string; path: string; title: string | null };
  node: VfsNode;
  items: VfsNode[];
  file: ShareFile | null;
  readOnly?: boolean;
};

function b64ToBlob(b64: string, mime: string): Blob {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

/**
 * Landing page for a Files share link (`/share/<token>`).
 * Resolving a share requires sign-in (the token alone never exposes data
 * to anonymous visitors); signed-out visitors get the normal sign-in
 * screen here and the share resolves in place once they are in.
 * File bodies render through the same safe classification as the Viewer —
 * shared HTML/SVG is shown as source, never executed.
 */
function SharePage() {
  const { token } = Route.useParams();
  const navigate = useNavigate();
  const [out, setOut] = useState<ShareOut | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setError(null);
    void resolveShareFn({ data: { token } })
      .then((raw) => {
        if (alive) setOut(decode<ShareOut>(raw));
      })
      .catch((e: unknown) => {
        if (alive) setError(errMsg(e));
      });
    return () => {
      alive = false;
    };
  }, [token]);

  const file = out?.file ?? null;
  const kind = file ? classifyViewer(file.mimeType, file.path || out?.node.path || "") : "download";
  useEffect(() => {
    if (!file || kind === "text") {
      setUrl(null);
      return undefined;
    }
    const type = safeBlobMime(file.mimeType, file.path || "", kind);
    const blob =
      file.encoding === "base64" ? b64ToBlob(file.content, type) : new Blob([file.content], { type });
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file, kind]);

  function openInTrosmos() {
    if (!out) return;
    // Route through the app deep link so the window opens only after the
    // desktop has finished restoring the saved layout (no race).
    const appId = out.node.isDir ? "files" : "editor";
    void navigate({
      to: "/app/$appId",
      params: { appId },
      search: { path: out.node.path },
    });
  }

  return (
    <HomeGate>
      <main className="relative min-h-screen px-4 py-10 sm:px-6">
        <Wallpaper id="aurora" dim={0.25} />
        <div className="glass-strong relative z-10 mx-auto w-full max-w-2xl rounded-3xl p-6 sm:p-8">
          <header className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-1">
              <TrosmosMark size={20} />
            </span>
            <div className="min-w-0">
              <h1 className="truncate font-display text-xl">Shared in Trosmos</h1>
              <p className="text-sm text-muted">
                {out ? out.node.path : "Resolving share…"}
                {out?.readOnly ? " · read-only" : ""}
              </p>
            </div>
          </header>

          {error ? (
            <Empty
              title="This share cannot be opened"
              body={error}
              action={
                <Link to="/" className="text-sm underline underline-offset-4">
                  Back to your desktop
                </Link>
              }
            />
          ) : !out ? (
            <Empty title="Loading share…" />
          ) : out.node.isDir ? (
            <div className="space-y-3">
              <ul className="divide-y divide-line">
                {out.items.map((n) => (
                  <li key={n.id} className="flex items-center justify-between py-2 text-sm">
                    <span className="truncate">{n.isDir ? `${n.name}/` : n.name}</span>
                    <span className="text-xs text-faint">{n.isDir ? "Folder" : `${n.size} B`}</span>
                  </li>
                ))}
                {!out.items.length ? <li className="py-2 text-sm text-muted">This folder is empty.</li> : null}
              </ul>
              <GhostBtn onClick={openInTrosmos}>Open folder in Trosmos</GhostBtn>
            </div>
          ) : file ? (
            <div className="space-y-3">
              {kind === "pdf" && url ? (
                <iframe title="Shared document" src={url} sandbox="" referrerPolicy="no-referrer" className="h-[60vh] w-full rounded-xl bg-surface-1" />
              ) : kind === "image" && url ? (
                <img src={url} alt={file.name || file.path} className="max-h-[60vh] w-full rounded-xl object-contain" />
              ) : kind === "audio" && url ? (
                <audio src={url} controls className="w-full" />
              ) : kind === "video" && url ? (
                <video src={url} controls className="max-h-[60vh] w-full rounded-xl bg-black" />
              ) : kind === "text" ? (
                <div className="max-h-[60vh] overflow-auto rounded-xl bg-surface-1">
                  <pre className="p-3 font-mono text-xs whitespace-pre-wrap">{file.content}</pre>
                </div>
              ) : (
                <p className="text-sm text-muted">
                  This file type ({file.mimeType || "unknown"}) has no safe preview. Open it in Trosmos to download or edit it.
                </p>
              )}
              <GhostBtn onClick={openInTrosmos}>Open in Trosmos</GhostBtn>
            </div>
          ) : null}
        </div>
      </main>
    </HomeGate>
  );
}
