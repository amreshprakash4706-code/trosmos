import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Download, Monitor, Moon, Palette, Sun, Trash2, Upload } from "lucide-react";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import { authClient } from "@/lib/auth/client";
import {
  addMemoryFn,
  clearSearchHistoryFn,
  deleteAccountFn,
  deleteMemoryFn,
  exportBackupFn,
  getSettingsFn,
  importBackupFn,
  memoriesFn,
  pendingMutationsFn,
  revokeSessionFn,
  sessionsFn,
  statsFn,
  updateMemoryFn,
  updateProfileFn,
  decode,
} from "@/lib/trosmos/api";
import { DEFAULT_SETTINGS, OS_VERSION, formatBytes, type OsSettings } from "@/lib/trosmos/core";
import { formatShortcut, groupedShortcuts } from "@/lib/trosmos/shortcuts";
import { hashPin, isValidPin } from "@/lib/trosmos/pin";
import type { Json } from "@/lib/trosmos/types";
import {
  FONT_PAIRS,
  MONO_FONTS,
  THEMES,
  THEME_BY_ID,
  themeContrastReport,
  type CustomTheme,
} from "@/lib/theme";
import { WALLPAPERS } from "@/lib/theme/wallpapers";
import { useOs } from "@/os/store";
import { patchSettings } from "@/os/settings-sync";
import { GhostBtn, errMsg } from "./ui";

const ACCENTS = [
  "#3B82F6",
  "#06B6D4",
  "#14B8A6",
  "#10B981",
  "#84CC16",
  "#EAB308",
  "#F59E0B",
  "#F97316",
  "#EF4444",
  "#EC4899",
  "#A855F7",
  "#6366F1",
  "#64748B",
  "#E2E8F0",
];

const NAV: Array<{ group: string; items: string[] }> = [
  { group: "Personalise", items: ["Appearance", "Wallpaper", "Desktop"] },
  { group: "System", items: ["Notifications", "Security", "Accessibility"] },
  { group: "Data", items: ["Storage", "Privacy"] },
  { group: "Account", items: ["Account", "Sessions"] },
  { group: "Trosmos", items: ["AI", "About"] },
];

export function SettingsApp() {
  const user = useCurrentUser();
  const [tab, setTab] = useState("Appearance");
  const [prefs, setPrefs] = useState<OsSettings>(DEFAULT_SETTINGS);
  const [display, setDisplay] = useState(user?.displayName || "");
  const [tz, setTz] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [status, setStatus] = useState<string | null>(null);
  const [mems, setMems] = useState<Array<{ id: string; content: string; created_at: string }>>([]);
  const [memDraft, setMemDraft] = useState("");
  const [editMem, setEditMem] = useState<Record<string, string>>({});
  const [sessions, setSessions] = useState<
    Array<{ id: string; createdAt: string; expiresAt: string; ipAddress: string | null; userAgent: string | null; current: boolean }>
  >([]);
  const [quota, setQuota] = useState<{ used: number; limit: number; files: number } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState("");
  const [pending, setPending] = useState<Array<{ op: string; status: string; error?: string | null }>>([]);

  useEffect(() => {
    void getSettingsFn().then((s) => {
      const next = decode<OsSettings>(s);
      setPrefs(next);
      useOs.getState().setSettings(next);
    });
    void memoriesFn().then((m) => setMems(decode(m, [] as typeof mems)));
    void sessionsFn().then((s) => setSessions(decode(s, [] as typeof sessions)));
    void statsFn().then((s) => {
      const q = decode<{ used: number; limit: number; files: number }>(s);
      setQuota({ used: q.used, limit: q.limit, files: q.files });
    });
    void pendingMutationsFn()
      .then((rows) => setPending(decode(rows, [] as typeof pending)))
      .catch(() => setPending([]));
  }, []);

  async function save(patch: Partial<OsSettings>) {
    // Optimistic: the panel and the live desktop repaint immediately; the shared
    // writer coalesces the network round-trip and the server stays authoritative.
    setPrefs((prev) => ({ ...prev, ...patch }));
    patchSettings(patch);
  }

  const grouped = groupedShortcuts();
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <div className="flex h-full min-h-0">
      <aside className="w-44 shrink-0 overflow-auto border-r border-line p-2 text-sm">
        {NAV.map((section) => (
          <div key={section.group} className="mb-2">
            <h3 className="px-2 pb-1 pt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-faint">{section.group}</h3>
            {section.items.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setTab(n)}
                aria-current={tab === n ? "page" : undefined}
                className={`block w-full rounded-lg px-2 py-1.5 text-left transition-colors ${
                  tab === n ? "bg-[var(--accent-soft)] text-fg" : "text-muted hover:bg-surface-1 hover:text-fg"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        ))}
      </aside>

      <div className="min-w-0 flex-1 space-y-5 overflow-auto p-5">
        {status ? (
          <p className="rounded-lg bg-success-soft px-3 py-1.5 text-xs text-success" role="status">
            {status}
          </p>
        ) : null}

        {tab === "Appearance" ? <AppearancePanel prefs={prefs} save={save} /> : null}
        {tab === "Wallpaper" ? <WallpaperPanel prefs={prefs} save={save} /> : null}
        {tab === "Desktop" ? (
          <>
            <Heading title="Desktop" hint="How windows, the dock and desktop icons behave." />
            <Section title="Windows">
              <Toggle label="Snap windows to edges and corners" checked={prefs.snapWindows} onChange={(v) => void save({ snapWindows: v })} />
              <Toggle label="Dim inactive windows" checked={prefs.dimInactive} onChange={(v) => void save({ dimInactive: v })} />
              <Choice
                label="Window style"
                value={prefs.windowStyle}
                options={[
                  { value: "glass", label: "Glass" },
                  { value: "solid", label: "Solid" },
                ]}
                onChange={(v) => void save({ windowStyle: v as "glass" | "solid" })}
              />
            </Section>
            <Section title="Dock & launcher">
              <Toggle label="Dock magnification" checked={prefs.dockMagnify} onChange={(v) => void save({ dockMagnify: v })} />
              <Toggle label="Compact dock" checked={prefs.compactDock} onChange={(v) => void save({ compactDock: v })} />
              <Choice
                label="Dock position"
                value={prefs.dockPosition}
                options={[
                  { value: "bottom", label: "Bottom" },
                  { value: "left", label: "Left rail" },
                ]}
                onChange={(v) => void save({ dockPosition: v as "bottom" | "left" })}
              />
            </Section>
            <Section title="Desktop icons & widgets">
              <Toggle label="Show desktop icons" checked={prefs.showDesktopIcons} onChange={(v) => void save({ showDesktopIcons: v })} />
              <Toggle label="Show widgets" checked={prefs.showWidgets} onChange={(v) => void save({ showWidgets: v })} />
              <div className="grid gap-1.5 pl-1 sm:grid-cols-2">
                <Toggle label="Clock" checked={prefs.widgetClock} onChange={(v) => void save({ widgetClock: v })} compact />
                <Toggle label="Agenda" checked={prefs.widgetAgenda} onChange={(v) => void save({ widgetAgenda: v })} compact />
                <Toggle label="Tasks" checked={prefs.widgetTasks} onChange={(v) => void save({ widgetTasks: v })} compact />
                <Toggle label="Quick note" checked={prefs.widgetNotes} onChange={(v) => void save({ widgetNotes: v })} compact />
                <Toggle label="System" checked={prefs.widgetSystem} onChange={(v) => void save({ widgetSystem: v })} compact />
              </div>
              <Slider label="Desktop grid spacing" value={prefs.desktopGrid} min={64} max={140} step={4} suffix="px" onChange={(v) => void save({ desktopGrid: v })} />
            </Section>
            <Section title="Clock & calendar">
              <Choice
                label="Clock format"
                value={prefs.clockFormat}
                options={[
                  { value: "24h", label: "24-hour" },
                  { value: "12h", label: "12-hour" },
                ]}
                onChange={(v) => void save({ clockFormat: v as "12h" | "24h" })}
              />
              <Choice
                label="Week starts on"
                value={String(prefs.calendarFirstDay)}
                options={[
                  { value: "0", label: "Sunday" },
                  { value: "1", label: "Monday" },
                ]}
                onChange={(v) => void save({ calendarFirstDay: Number(v) })}
              />
            </Section>
            <Section title="Small screens">
              <Toggle
                label="One window at a time on phones"
                checked={prefs.mobileSingleWindow}
                onChange={(v) => void save({ mobileSingleWindow: v })}
              />
            </Section>
          </>
        ) : null}

        {tab === "Notifications" ? (
          <>
            <Heading title="Notifications" hint="Reminders, task due dates and background jobs." />
            <Section title="Delivery">
              <Toggle label="In-OS notifications" checked={prefs.notificationsEnabled} onChange={(v) => void save({ notificationsEnabled: v })} />
              <Toggle
                label="Desktop notifications (asks permission)"
                checked={prefs.browserNotifications}
                onChange={async (v) => {
                  if (v && "Notification" in window) {
                    const perm = await Notification.requestPermission();
                    await save({ browserNotifications: perm === "granted" });
                  } else {
                    await save({ browserNotifications: false });
                  }
                }}
              />
              <Toggle label="Do not disturb" checked={prefs.doNotDisturb} onChange={(v) => void save({ doNotDisturb: v })} />
            </Section>
            <Section title="Quiet hours">
              <Toggle label="Mute alerts during quiet hours" checked={prefs.quietHoursEnabled} onChange={(v) => void save({ quietHoursEnabled: v })} />
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <label className="flex items-center gap-2">
                  From
                  <input
                    type="time"
                    value={prefs.quietFrom}
                    onChange={(e) => void save({ quietFrom: e.target.value })}
                    className="rounded-lg border border-line bg-surface-1 px-2 py-1"
                  />
                </label>
                <label className="flex items-center gap-2">
                  To
                  <input
                    type="time"
                    value={prefs.quietTo}
                    onChange={(e) => void save({ quietTo: e.target.value })}
                    className="rounded-lg border border-line bg-surface-1 px-2 py-1"
                  />
                </label>
              </div>
            </Section>
            <Section title="Sound">
              <Toggle label="Interface sounds" checked={prefs.soundEnabled} onChange={(v) => void save({ soundEnabled: v })} />
              <Slider label="Volume" value={Math.round(prefs.soundVolume * 100)} min={0} max={100} step={5} suffix="%" onChange={(v) => void save({ soundVolume: v / 100 })} />
            </Section>
          </>
        ) : null}

        {tab === "Security" ? <SecurityPanel prefs={prefs} save={save} setStatus={setStatus} /> : null}

        {tab === "Accessibility" ? (
          <>
            <Heading title="Accessibility" hint="Trosmos respects your system settings and adds its own controls." />
            <Section title="Vision & motion">
              <Toggle label="Reduce motion" checked={prefs.reduceMotion} onChange={(v) => void save({ reduceMotion: v })} />
              <Toggle label="High contrast" checked={prefs.highContrast} onChange={(v) => void save({ highContrast: v })} />
              <Toggle label="Larger click targets" checked={prefs.largePointer} onChange={(v) => void save({ largePointer: v })} />
              <Slider label="Text size" value={Math.round(prefs.textScale * 100)} min={85} max={140} step={5} suffix="%" onChange={(v) => void save({ textScale: v / 100 })} />
              <p className="text-xs text-muted">
                Motion presets live in Appearance. The high-contrast themes in the theme gallery target WCAG AAA.
              </p>
            </Section>
            <Section title="Shortcut map">
              {Object.entries(grouped).map(([group, list]) => (
                <div key={group} className="mb-2">
                  <div className="mt-2 text-[10px] font-medium uppercase tracking-widest text-faint">{group}</div>
                  {list.map((s) => (
                    <div key={s.id} className="flex justify-between py-0.5 text-sm">
                      <span>{s.label}</span>
                      <kbd className="text-muted">{formatShortcut(s.keys, isMac)}</kbd>
                    </div>
                  ))}
                </div>
              ))}
            </Section>
          </>
        ) : null}

        {tab === "Privacy" ? (
          <>
            <Heading title="Privacy" hint="Your data is scoped to your account. Nothing is shared unless you create a link." />
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Files, notes, tasks and AI conversations belong to the signed-in account. Other accounts cannot read them.
              Read-only share links are the only way out, and you can revoke them at any time from the app that created them.
            </p>
            <Section title="Search">
              <Toggle label="Store search history on this account" checked={prefs.privacyStoreSearch} onChange={(v) => void save({ privacyStoreSearch: v })} />
              <GhostBtn
                onClick={async () => {
                  await clearSearchHistoryFn();
                  setStatus("Search history cleared");
                }}
              >
                Clear search history
              </GhostBtn>
            </Section>
            <Section title="AI memories">
              <form
                className="flex gap-2"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!memDraft.trim()) return;
                  await addMemoryFn({ data: { content: memDraft } });
                  setMemDraft("");
                  setMems((await memoriesFn()) as typeof mems);
                }}
              >
                <input
                  value={memDraft}
                  onChange={(e) => setMemDraft(e.target.value)}
                  placeholder="Something Trosmos AI should remember…"
                  className="min-w-0 flex-1 rounded-xl border border-line bg-surface-1 px-3 py-2 text-sm"
                />
                <GhostBtn type="submit">Add</GhostBtn>
              </form>
              {!mems.length ? <p className="text-sm text-muted">No stored memories.</p> : null}
              {mems.map((m) => (
                <div key={m.id} className="flex items-start gap-2 rounded-xl bg-surface-1 p-2 text-sm">
                  <textarea
                    value={editMem[m.id] ?? m.content}
                    onChange={(e) => setEditMem((s) => ({ ...s, [m.id]: e.target.value }))}
                    className="min-h-16 min-w-0 flex-1 resize-none bg-transparent outline-none"
                  />
                  <GhostBtn
                    onClick={async () => {
                      await updateMemoryFn({ data: { id: m.id, content: editMem[m.id] ?? m.content } });
                      setMems((await memoriesFn()) as typeof mems);
                    }}
                  >
                    Save
                  </GhostBtn>
                  <GhostBtn
                    danger
                    onClick={async () => {
                      await deleteMemoryFn({ data: { id: m.id } });
                      setMems((await memoriesFn()) as typeof mems);
                    }}
                  >
                    Delete
                  </GhostBtn>
                </div>
              ))}
            </Section>
          </>
        ) : null}

        {tab === "Account" ? (
          <>
            <Heading title="Account" hint={user?.primaryEmail ?? ""} />
            <Section title="Profile">
              <label className="block text-sm">
                Display name
                <input
                  value={display}
                  onChange={(e) => setDisplay(e.target.value)}
                  className="mt-1 w-full max-w-sm rounded-xl border border-line bg-surface-1 px-3 py-2"
                />
              </label>
              <label className="block text-sm">
                Timezone
                <input
                  value={tz}
                  onChange={(e) => setTz(e.target.value)}
                  className="mt-1 w-full max-w-sm rounded-xl border border-line bg-surface-1 px-3 py-2"
                />
              </label>
              <GhostBtn
                onClick={async () => {
                  await updateProfileFn({ data: { displayName: display, timezone: tz } });
                  setStatus("Profile saved");
                }}
              >
                Save profile
              </GhostBtn>
              <div className="pt-1">
                <UserButton />
              </div>
            </Section>
            <Section title="Delete account" tone="danger">
              <p className="text-sm text-muted">
                Permanently deletes this Trosmos account and all private data. Type DELETE to confirm.
              </p>
              <input
                value={confirmDelete}
                onChange={(e) => setConfirmDelete(e.target.value)}
                placeholder="DELETE"
                className="w-full max-w-sm rounded-xl border border-line bg-surface-1 px-3 py-2 text-sm"
              />
              <GhostBtn
                danger
                onClick={async () => {
                  await deleteAccountFn({ data: { confirm: confirmDelete } });
                  await authClient.signOut();
                  window.location.assign("/");
                }}
              >
                Delete account
              </GhostBtn>
            </Section>
          </>
        ) : null}

        {tab === "Sessions" ? (
          <>
            <Heading title="Sessions" hint="Revoking a session signs that device out immediately." />
            {!sessions.length ? <p className="text-sm text-muted">No session rows available in this environment.</p> : null}
            {sessions.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-3 rounded-xl bg-surface-1 p-3 text-sm">
                <div className="min-w-0">
                  <div className="truncate">
                    {s.current ? "This device · " : ""}
                    {s.userAgent || s.id}
                  </div>
                  <div className="text-[11px] text-faint">
                    {new Date(s.createdAt).toLocaleString()} · expires {new Date(s.expiresAt).toLocaleString()}
                    {s.ipAddress ? ` · ${s.ipAddress}` : ""}
                  </div>
                </div>
                <GhostBtn
                  danger
                  onClick={async () => {
                    await revokeSessionFn({ data: { id: s.id } });
                    setSessions((await sessionsFn()) as typeof sessions);
                  }}
                >
                  Revoke
                </GhostBtn>
              </div>
            ))}
          </>
        ) : null}

        {tab === "Storage" ? (
          <>
            <Heading title="Storage" hint="Files, versions and backups." />
            {quota ? (
              <Section title="Usage">
                <div className="mb-1 text-sm text-muted">
                  {formatBytes(quota.used)} of {formatBytes(quota.limit)} · {quota.files} files
                </div>
                <div className="h-2 max-w-sm overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full bg-[var(--accent)]"
                    style={{ width: `${Math.min(100, Math.round((quota.used / Math.max(1, quota.limit)) * 100))}%` }}
                  />
                </div>
              </Section>
            ) : null}
            {pending.length ? (
              <Section title="Queued mutations">
                <p className="text-xs text-muted">Server-side pending mutations for this account (offline replay leftovers).</p>
                {pending.map((p, i) => (
                  <div key={i} className="text-xs text-faint">
                    {p.op} · {p.status}
                    {p.error ? ` · ${p.error}` : ""}
                  </div>
                ))}
              </Section>
            ) : null}
            <Section title="Backup">
              <p className="text-sm text-muted">
                Export a JSON archive of your files, notes, tasks, events and settings. Import restores into this account only.
              </p>
              <div className="flex gap-2">
                <GhostBtn
                  onClick={async () => {
                    const data = await exportBackupFn();
                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `trosmos-backup-${new Date().toISOString().slice(0, 10)}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                    setStatus("Backup downloaded");
                  }}
                >
                  Export backup
                </GhostBtn>
                <label className="cursor-pointer rounded-lg border border-line px-2.5 py-1.5 text-sm hover:bg-surface-2">
                  Import…
                  <input
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      try {
                        const backup = JSON.parse(await f.text()) as { [key: string]: Json };
                        await importBackupFn({ data: { backup, overwrite: false } });
                        setStatus("Import complete");
                      } catch (err) {
                        setStatus(errMsg(err));
                      }
                    }}
                  />
                </label>
              </div>
            </Section>
          </>
        ) : null}

        {tab === "AI" ? (
          <>
            <Heading title="Trosmos AI" hint="Grok, on the server, with explicit confirmation before anything changes." />
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              The copilot can search your files, read notes and propose changes. Every mutating tool waits for your
              confirmation, and actions are scoped to the signed-in account. Chat is request/response (not token streaming)
              so a tool confirmation can run against a complete reply.
            </p>
            <Section title="Safety">
              <Toggle label="Confirm file and data changes" checked={prefs.aiConfirmMutations} onChange={(v) => void save({ aiConfirmMutations: v })} />
              <p className="text-xs text-muted">
                Memories you save in Privacy are available to the copilot on this account only.
              </p>
            </Section>
          </>
        ) : null}

        {tab === "About" ? (
          <>
            <Heading title={`Trosmos OS ${OS_VERSION}`} hint="An AI-native operating environment for the web." />
            <Section title="What's new in 6.0">
              <ul className="space-y-1.5 text-sm">
                {[
                  "Twelve full themes plus light, high-contrast and custom palettes — the whole OS repaints, including terminal and syntax colours.",
                  "A new appearance engine: accent, density, radius, blur, text size, fonts and motion are all live.",
                  "Fourteen procedural wallpapers that follow the theme and freeze under reduce-motion.",
                  "Desktop widgets for clock, agenda, tasks, quick notes and system health — all real data.",
                  "Mission Control, a window switcher and a keyboard-first command palette.",
                  "Session lock with an optional PIN and automatic idle lock.",
                  "Rebuilt Settings, a lighter shell and a much smaller first load.",
                ].map((line) => (
                  <li key={line} className="flex gap-2">
                    <Check size={14} className="mt-0.5 shrink-0 text-success" />
                    <span className="text-muted">{line}</span>
                  </li>
                ))}
              </ul>
            </Section>
            <Section title="Details">
              <dl className="grid grid-cols-[9rem_1fr] gap-y-1 text-sm">
                <dt className="text-muted">Version</dt>
                <dd className="font-mono-ui">{OS_VERSION}</dd>
                <dt className="text-muted">Engine</dt>
                <dd>TanStack Start · React 19 · Vite 8</dd>
                <dt className="text-muted">Shell</dt>
                <dd>Trosmos shell (sandboxed, not a host shell)</dd>
                <dt className="text-muted">Files</dt>
                <dd>Postgres-backed VFS with versions and trash</dd>
                <dt className="text-muted">AI</dt>
                <dd>Grok via the server, confirmation-gated</dd>
              </dl>
            </Section>
          </>
        ) : null}
      </div>
    </div>
  );
}

/* ── Appearance ───────────────────────────────────────────────────────────── */

function AppearancePanel({ prefs, save }: { prefs: OsSettings; save: (patch: Partial<OsSettings>) => Promise<void> }) {
  const [customOpen, setCustomOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const report = useMemo(() => themeContrastReport(prefs), [prefs]);
  const activeId = prefs.theme;

  const removeCustom = (id: string) => {
    const next = prefs.customThemes.filter((c) => c.id !== id);
    void save({ customThemes: next, ...(activeId === `custom:${id}` ? { theme: "midnight" } : {}) });
  };

  return (
    <>
      <Heading title="Appearance" hint="Every theme repaints windows, menus, terminal, syntax and charts together." />

      <Section title="Theme">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <ThemeCard
            id="auto"
            name="Automatic"
            note="Follows your system, or your schedule"
            swatches={["#0e1016", "#171b23", "#3b82f6"]}
            fg="#f2f5fb"
            scheme="auto"
            active={activeId === "auto"}
            onClick={() => void save({ theme: "auto" })}
          />
          {THEMES.map((t) => (
            <ThemeCard
              key={t.id}
              id={t.id}
              name={t.name}
              note={t.note}
              swatches={[t.bg, t.canvas, t.accent]}
              fg={t.fg}
              scheme={t.colorScheme}
              active={activeId === t.id}
              onClick={() => void save({ theme: t.id })}
            />
          ))}
          {prefs.customThemes.map((c) => {
            const base = THEME_BY_ID[c.base] ?? THEMES[0];
            return (
              <ThemeCard
                key={c.id}
                id={`custom:${c.id}`}
                name={c.name || "Custom"}
                note={`Based on ${base.name}`}
                swatches={[base.bg, base.canvas, c.accent]}
                fg={base.fg}
                scheme={base.colorScheme}
                active={activeId === `custom:${c.id}`}
                onClick={() => void save({ theme: `custom:${c.id}` })}
                onRemove={() => removeCustom(c.id)}
              />
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <GhostBtn onClick={() => setCustomOpen((v) => !v)}>{customOpen ? "Close builder" : "Build a custom theme"}</GhostBtn>
          <GhostBtn onClick={() => fileRef.current?.click()}>
            <Upload size={12} className="mr-1 inline" /> Import themes
          </GhostBtn>
          <GhostBtn
            onClick={() => {
              const blob = new Blob([JSON.stringify({ themes: prefs.customThemes }, null, 2)], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "trosmos-themes.json";
              a.click();
              URL.revokeObjectURL(url);
            }}
          >
            <Download size={12} className="mr-1 inline" /> Export themes
          </GhostBtn>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                const parsed = JSON.parse(await f.text()) as { themes?: CustomTheme[] };
                const incoming = (parsed.themes ?? []).filter((t) => t && t.id && t.name);
                if (!incoming.length) return;
                const merged = [...prefs.customThemes.filter((c) => !incoming.some((i) => i.id === c.id)), ...incoming];
                await save({ customThemes: merged });
              } catch {
                /* invalid file — nothing changes */
              }
            }}
          />
        </div>
        {customOpen ? <CustomThemeBuilder prefs={prefs} save={save} onDone={() => setCustomOpen(false)} /> : null}
      </Section>

      {activeId === "auto" ? (
        <Section title="Automatic theme">
          <Toggle
            label="Switch on a schedule"
            checked={prefs.themeScheduleEnabled}
            onChange={(v) => void save({ themeScheduleEnabled: v })}
          />
          <div className="grid gap-2 sm:grid-cols-2">
            <ThemeSelect label="Daylight theme" value={prefs.autoThemeLight} onChange={(v) => void save({ autoThemeLight: v })} />
            <ThemeSelect label="Night theme" value={prefs.autoThemeDark} onChange={(v) => void save({ autoThemeDark: v })} />
            <label className="flex items-center gap-2 text-sm">
              Light at
              <input
                type="time"
                value={prefs.themeLightAt}
                onChange={(e) => void save({ themeLightAt: e.target.value })}
                className="rounded-lg border border-line bg-surface-1 px-2 py-1"
              />
            </label>
            <label className="flex items-center gap-2 text-sm">
              Dark at
              <input
                type="time"
                value={prefs.themeDarkAt}
                onChange={(e) => void save({ themeDarkAt: e.target.value })}
                className="rounded-lg border border-line bg-surface-1 px-2 py-1"
              />
            </label>
          </div>
          <p className="text-xs text-muted">
            With no schedule, Automatic follows your operating system's light/dark preference.
          </p>
        </Section>
      ) : null}

      <Section title="Accent">
        <div className="flex flex-wrap items-center gap-1.5">
          {ACCENTS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Accent ${c}`}
              aria-pressed={prefs.accentColor.toLowerCase() === c.toLowerCase()}
              onClick={() => void save({ accentColor: c })}
              className={`size-7 rounded-full border border-line-strong transition-transform hover:scale-110 ${
                prefs.accentColor.toLowerCase() === c.toLowerCase() ? "ring-2 ring-[var(--fg)] ring-offset-2 ring-offset-[var(--bg-canvas)]" : ""
              }`}
              style={{ background: c }}
            />
          ))}
          <label className="ml-1 flex items-center gap-2 text-xs text-muted">
            Custom
            <input
              type="color"
              value={prefs.accentColor}
              onChange={(e) => void save({ accentColor: e.target.value })}
              className="size-7 cursor-pointer rounded border border-line bg-transparent"
            />
          </label>
        </div>
        <p className="text-xs text-muted">
          Text on the accent is chosen automatically to stay legible; the app never relies on a fixed white label.
        </p>
      </Section>

      <Section title="Layout & type">
        <Choice
          label="Density"
          value={prefs.density}
          options={[
            { value: "compact", label: "Compact" },
            { value: "comfortable", label: "Comfortable" },
            { value: "spacious", label: "Spacious" },
          ]}
          onChange={(v) => void save({ density: v as OsSettings["density"] })}
        />
        <Slider label="Corner radius" value={prefs.radius} min={0} max={28} step={1} suffix="px" onChange={(v) => void save({ radius: v })} />
        <Slider label="Glass blur" value={prefs.blur} min={0} max={48} step={2} suffix="px" onChange={(v) => void save({ blur: v })} />
        <Slider label="Text size" value={Math.round(prefs.textScale * 100)} min={85} max={140} step={5} suffix="%" onChange={(v) => void save({ textScale: v / 100 })} />
        <div className="grid gap-2 sm:grid-cols-2">
          <Choice
            label="Interface font"
            value={prefs.fontPair}
            options={FONT_PAIRS.map((f) => ({ value: f.id, label: f.name }))}
            onChange={(v) => void save({ fontPair: v })}
          />
          <Choice
            label="Code font"
            value={prefs.monoFont}
            options={MONO_FONTS.map((f) => ({ value: f.id, label: f.name }))}
            onChange={(v) => void save({ monoFont: v })}
          />
        </div>
      </Section>

      <Section title="Motion">
        <Choice
          label="Speed"
          value={prefs.motion}
          options={[
            { value: "full", label: "Full" },
            { value: "snappy", label: "Snappy" },
            { value: "none", label: "Off" },
          ]}
          onChange={(v) => void save({ motion: v as OsSettings["motion"] })}
        />
        <Toggle label="Animate wallpapers" checked={prefs.animatedWallpaper} onChange={(v) => void save({ animatedWallpaper: v })} />
        <Toggle label="Reduce motion everywhere" checked={prefs.reduceMotion} onChange={(v) => void save({ reduceMotion: v })} />
      </Section>

      <Section title="Contrast report" hint="Checked live against the theme you are using.">
        <div className="max-w-md space-y-1">
          {report.rows.map((row) => {
            const pass = row.ratio + 0.001 >= row.required;
            return (
              <div key={row.label} className="flex items-center gap-2 text-xs">
                <span className={`grid size-4 place-items-center rounded-full ${pass ? "bg-success-soft text-success" : "bg-danger-soft text-danger"}`}>
                  {pass ? <Check size={10} /> : "!"}
                </span>
                <span className="flex-1 text-muted">{row.label}</span>
                <span className="font-mono-ui tabular-nums">{row.ratio.toFixed(2)}:1</span>
                <span className="w-16 text-right text-faint">{row.required}:1</span>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}

function ThemeCard({
  name,
  note,
  swatches,
  fg,
  scheme,
  active,
  onClick,
  onRemove,
}: {
  id: string;
  name: string;
  note: string;
  swatches: string[];
  fg: string;
  scheme: "dark" | "light" | "auto";
  active: boolean;
  onClick: () => void;
  onRemove?: () => void;
}) {
  const Icon = scheme === "light" ? Sun : scheme === "dark" ? Moon : Monitor;
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border text-left transition-colors ${
        active ? "border-[var(--accent)] ring-1 ring-[var(--accent)]" : "border-line hover:border-line-strong"
      }`}
      style={{ background: swatches[0], color: fg }}
    >
      <button type="button" onClick={onClick} aria-pressed={active} className="block w-full text-left">
        <div className="flex h-14 items-end gap-1 p-2" style={{ background: swatches[0] }}>
          <span className="h-6 flex-1 rounded" style={{ background: swatches[1] }} />
          <span className="h-6 w-3 rounded" style={{ background: swatches[2] }} />
          <span className="h-6 w-1.5 rounded opacity-80" style={{ background: fg }} />
        </div>
        <div className="px-2 py-1.5" style={{ background: swatches[1] }}>
          <div className="flex items-center gap-1 text-xs font-medium">
            <Icon size={11} className="opacity-60" />
            <span className="truncate">{name}</span>
          </div>
          <p className="line-clamp-2 text-[10px] leading-tight opacity-70">{note}</p>
        </div>
      </button>
      {onRemove ? (
        <button
          type="button"
          aria-label={`Delete ${name}`}
          className="absolute right-1 top-1 rounded bg-[var(--scrim)] p-1 text-danger opacity-0 transition-opacity group-hover:opacity-100"
          onClick={onRemove}
        >
          <Trash2 size={11} />
        </button>
      ) : null}
    </div>
  );
}

function CustomThemeBuilder({
  prefs,
  save,
  onDone,
}: {
  prefs: OsSettings;
  save: (patch: Partial<OsSettings>) => Promise<void>;
  onDone: () => void;
}) {
  const [name, setName] = useState("My theme");
  const [base, setBase] = useState(prefs.theme.startsWith("custom:") ? "midnight" : prefs.theme === "auto" ? "midnight" : prefs.theme);
  const [accent, setAccent] = useState(prefs.accentColor);
  const [tint, setTint] = useState(0.4);

  return (
    <div className="rounded-xl border border-line bg-surface-1 p-3">
      <h4 className="text-sm font-medium">Custom theme</h4>
      <p className="mb-2 text-xs text-muted">
        Pick a base palette and an accent; Trosmos derives the full scale and keeps every pair above its contrast target.
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="block text-xs text-muted">
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm text-fg"
          />
        </label>
        <label className="block text-xs text-muted">
          Based on
          <select
            value={base}
            onChange={(e) => setBase(e.target.value)}
            className="mt-1 w-full rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm text-fg"
          >
            {THEMES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs text-muted">
          Accent
          <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="size-8 rounded border border-line" />
        </label>
        <label className="block text-xs text-muted">
          Tint strength
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(tint * 100)}
            onChange={(e) => setTint(Number(e.target.value) / 100)}
            className="mt-2 w-full accent-[var(--accent)]"
          />
        </label>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <GhostBtn onClick={onDone}>Cancel</GhostBtn>
        <GhostBtn
          onClick={async () => {
            const id = `t${Date.now().toString(36)}`;
            const theme: CustomTheme = {
              id,
              name: name.trim() || "Custom",
              base,
              accent,
              tintStrength: tint,
              radius: prefs.radius,
              blur: prefs.blur,
              density: prefs.density,
            };
            await save({ customThemes: [...prefs.customThemes, theme], theme: `custom:${id}`, accentColor: accent });
            onDone();
          }}
        >
          Save theme
        </GhostBtn>
      </div>
    </div>
  );
}

function ThemeSelect({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-sm">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm"
      >
        {THEMES.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
    </label>
  );
}

/* ── Wallpaper ────────────────────────────────────────────────────────────── */

function WallpaperPanel({ prefs, save }: { prefs: OsSettings; save: (patch: Partial<OsSettings>) => Promise<void> }) {
  const override = useOs((s) => s.wallpaperOverride);
  return (
    <>
      <Heading title="Wallpaper" hint="Procedural, theme-aware and animation-capable — no image downloads." />
      <Section title="Per workspace">
        {override ? (
          <p className="rounded-lg bg-warning-soft px-3 py-1.5 text-xs text-warning">
            This workspace has its own wallpaper. Picking one below updates your global default.
            <button type="button" className="ml-2 underline" onClick={() => useOs.getState().setWallpaperOverride(null)}>
              Use global
            </button>
          </p>
        ) : (
          <p className="text-xs text-muted">This workspace follows your global wallpaper.</p>
        )}
      </Section>
      <Section title="Gallery">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {WALLPAPERS.map((w) => {
            const active = prefs.wallpaper === w.id;
            return (
              <button
                key={w.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  void save({ wallpaper: w.id });
                  useOs.getState().setWallpaperOverride(null);
                }}
                className={`overflow-hidden rounded-xl border text-left transition-colors ${
                  active ? "border-[var(--accent)] ring-1 ring-[var(--accent)]" : "border-line hover:border-line-strong"
                }`}
              >
                <span
                  aria-hidden
                  className={`wallpaper wallpaper-${w.id} block h-20 w-full`}
                  style={{ ["--wp-dim" as string]: "0.05" }}
                />
                <span className="block px-2 py-1.5">
                  <span className="flex items-center gap-1 text-xs font-medium">
                    <Palette size={10} className="text-faint" />
                    {w.name}
                    {w.animated ? <span className="ml-auto text-[9px] uppercase tracking-wide text-faint">live</span> : null}
                  </span>
                  <span className="block truncate text-[10px] text-faint">{w.note}</span>
                </span>
              </button>
            );
          })}
        </div>
        <Slider
          label="Wallpaper dimming"
          value={Math.round((prefs.wallpaperDim ?? 0.18) * 100)}
          min={0}
          max={70}
          step={2}
          suffix="%"
          onChange={(v) => void save({ wallpaperDim: v / 100 })}
        />
        <Toggle label="Animate live wallpapers" checked={prefs.animatedWallpaper} onChange={(v) => void save({ animatedWallpaper: v })} />
      </Section>
    </>
  );
}

/* ── Security ─────────────────────────────────────────────────────────────── */

function SecurityPanel({
  prefs,
  save,
  setStatus,
}: {
  prefs: OsSettings;
  save: (patch: Partial<OsSettings>) => Promise<void>;
  setStatus: (s: string) => void;
}) {
  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <>
      <Heading title="Security" hint="A session PIN stops a passer-by — the signed-in account is the real credential." />
      <Section title="Session PIN">
        {prefs.lockPinHash ? (
          <p className="text-sm text-success">A PIN is set. Locking the session requires it.</p>
        ) : (
          <p className="text-sm text-muted">No PIN yet. Add 4–8 digits to require one when you return.</p>
        )}
        <div className="flex flex-wrap items-end gap-2">
          <label className="text-xs text-muted">
            New PIN
            <input
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8))}
              inputMode="numeric"
              placeholder="4–8 digits"
              className="mt-1 w-32 rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm tracking-widest text-fg"
            />
          </label>
          <label className="text-xs text-muted">
            Confirm
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value.replace(/\D/g, "").slice(0, 8))}
              inputMode="numeric"
              placeholder="repeat"
              className="mt-1 w-32 rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm tracking-widest text-fg"
            />
          </label>
          <GhostBtn
            onClick={async () => {
              setError(null);
              if (!isValidPin(pin)) return setError("Use 4 to 8 digits.");
              if (pin !== confirm) return setError("The two PINs do not match.");
              await save({ lockPinHash: await hashPin(pin) });
              setPin("");
              setConfirm("");
              setStatus("Session PIN updated");
            }}
          >
            Save PIN
          </GhostBtn>
          {prefs.lockPinHash ? (
            <GhostBtn
              danger
              onClick={async () => {
                await save({ lockPinHash: null });
                setStatus("PIN removed");
              }}
            >
              Remove PIN
            </GhostBtn>
          ) : null}
        </div>
        {error ? <p className="text-xs text-danger">{error}</p> : null}
        <p className="text-[11px] leading-relaxed text-faint">
          The PIN is stored as a salted SHA-256 digest, never in plaintext. It is a convenience lock for an unattended
          screen, not disk encryption.
        </p>
      </Section>
      <Section title="Automatic lock">
        <Choice
          label="Lock after inactivity"
          value={String(prefs.autoLockMinutes)}
          options={[
            { value: "0", label: "Never" },
            { value: "1", label: "1 minute" },
            { value: "5", label: "5 minutes" },
            { value: "15", label: "15 minutes" },
            { value: "30", label: "30 minutes" },
            { value: "60", label: "1 hour" },
          ]}
          onChange={(v) => void save({ autoLockMinutes: Number(v) })}
        />
        <GhostBtn onClick={() => useOs.getState().setLocked(true)}>Lock now</GhostBtn>
      </Section>
    </>
  );
}

/* ── Small building blocks ────────────────────────────────────────────────── */

function Heading({ title, hint }: { title: string; hint?: string }) {
  return (
    <header>
      <h2 className="font-display text-xl">{title}</h2>
      {hint ? <p className="mt-0.5 max-w-xl text-xs text-muted">{hint}</p> : null}
    </header>
  );
}

function Section({
  title,
  hint,
  tone,
  children,
}: {
  title: string;
  hint?: string;
  tone?: "danger";
  children: React.ReactNode;
}) {
  return (
    <section className={`rounded-2xl border p-4 ${tone === "danger" ? "border-[var(--danger)]" : "border-line"} bg-[var(--bg-canvas)]/40`}>
      <h3 className="text-sm font-medium">{title}</h3>
      {hint ? <p className="mb-2 text-xs text-faint">{hint}</p> : <div className="mb-2" />}
      <div className="space-y-2.5">{children}</div>
    </section>
  );
}

function Toggle({
  label,
  checked,
  onChange,
  compact,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  compact?: boolean;
}) {
  return (
    <label className={`flex cursor-pointer items-center justify-between gap-3 ${compact ? "text-xs" : "text-sm"}`}>
      <span className="min-w-0">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${checked ? "bg-[var(--accent)]" : "bg-surface-3"}`}
      >
        <span
          className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-[18px]" : "translate-x-0.5"
          }`}
        />
      </button>
    </label>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
      <span className="text-muted">{label}</span>
      <div className="flex flex-wrap gap-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`rounded-lg px-2.5 py-1 text-xs transition-colors ${
              value === o.value ? "bg-[var(--accent)] text-[var(--accent-fg)]" : "bg-surface-1 text-muted hover:bg-surface-2 hover:text-fg"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex items-center gap-3 text-sm">
      <span className="flex-1 text-muted">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-40 accent-[var(--accent)]"
      />
      <span className="w-12 text-right text-xs tabular-nums text-faint">
        {value}
        {suffix ?? ""}
      </span>
    </label>
  );
}
