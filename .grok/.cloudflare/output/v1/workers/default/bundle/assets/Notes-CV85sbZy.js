import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { D as createNoteFn, G as exportNoteFn, L as deleteNoteFn, M as decode, O as createNoteFolderFn, R as deleteNoteFolderFn, Ut as updateNoteFn, Y as getNoteFn, gt as noteLinksFn, ht as noteFoldersFn, it as listNotesFn, mt as moveNoteFn } from "./api-BX-zDPjQ.js";
import { t as extractWikiLinks } from "./wiki-CPsIEIEn.js";
import { r as isBrowserOnline, t as enqueueLocal } from "./offline-Csf6tLLW.js";
import { i as errMsg, n as GhostBtn, r as Toolbar, t as Empty } from "./ui-DfrYH4Ob.js";
import { n as useOs } from "./store-ClkXN1kM.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/apps/Notes.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function NotesApp({ payload }) {
	const workspaceId = useOs((s) => s.workspaceId);
	const [notes, setNotes] = (0, import_react.useState)([]);
	const [folders, setFolders] = (0, import_react.useState)([]);
	const [folderId, setFolderId] = (0, import_react.useState)(null);
	const [active, setActive] = (0, import_react.useState)(null);
	const [title, setTitle] = (0, import_react.useState)("");
	const [content, setContent] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [links, setLinks] = (0, import_react.useState)({
		backlinks: [],
		outgoing: []
	});
	async function refresh() {
		try {
			const rows = await listNotesFn({ data: { workspaceId } });
			setNotes(rows);
			setFolders(await noteFoldersFn());
			if (payload?.noteId) open(payload.noteId);
			else if (!active && rows[0]) open(rows[0].id);
		} catch (e) {
			setError(errMsg(e));
		}
	}
	(0, import_react.useEffect)(() => {
		refresh();
	}, [workspaceId]);
	async function open(id) {
		const n = await getNoteFn({ data: { id } });
		setActive(n.id);
		setTitle(n.title);
		setContent(n.content);
		try {
			setLinks(await noteLinksFn({ data: { id } }));
		} catch {
			setLinks({
				backlinks: [],
				outgoing: []
			});
		}
	}
	async function save() {
		if (!active) return;
		try {
			if (!isBrowserOnline()) {
				await enqueueLocal("note.update", {
					id: active,
					title,
					content
				});
				return;
			}
			await updateNoteFn({ data: {
				id: active,
				title,
				content
			} });
			await refresh();
			setLinks(await noteLinksFn({ data: { id: active } }));
		} catch (e) {
			setError(errMsg(e));
		}
	}
	(0, import_react.useEffect)(() => {
		if (!active) return;
		const t = window.setTimeout(() => void save(), 900);
		return () => window.clearTimeout(t);
	}, [
		title,
		content,
		active
	]);
	const filtered = notes.filter((n) => {
		if (folderId && n.folder_id !== folderId) return false;
		return n.title.toLowerCase().includes(q.toLowerCase());
	});
	const wiki = extractWikiLinks(content);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "flex w-52 shrink-0 flex-col border-r border-line",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toolbar, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: async () => {
						const n = await createNoteFn({ data: {
							title: "Untitled",
							workspaceId
						} });
						if (folderId) await moveNoteFn({ data: {
							id: n.id,
							folderId
						} });
						await refresh();
						await open(n.id);
					},
					children: "New"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: async () => {
						const name = window.prompt("Folder name");
						if (!name) return;
						await createNoteFolderFn({ data: {
							name,
							parentId: folderId
						} });
						await refresh();
					},
					children: "Folder"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-line px-2 py-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `block w-full rounded-lg px-2 py-1 text-left text-xs ${!folderId ? "bg-surface-2" : "text-muted"}`,
						onClick: () => setFolderId(null),
						children: "All notes"
					}), folders.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `min-w-0 flex-1 truncate rounded-lg px-2 py-1 text-left text-xs ${folderId === f.id ? "bg-surface-2" : "text-muted"}`,
							onClick: () => setFolderId(f.id),
							children: f.path
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "px-1 text-[10px] text-danger",
							onClick: async () => {
								await deleteNoteFolderFn({ data: { id: f.id } });
								if (folderId === f.id) setFolderId(null);
								await refresh();
							},
							children: "×"
						})]
					}, f.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Filter notes",
					className: "m-2 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 flex-1 overflow-auto",
					children: filtered.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void open(n.id),
						className: `block w-full px-3 py-2 text-left hover:bg-surface-1 ${active === n.id ? "bg-surface-2" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "truncate text-sm",
							children: n.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "truncate text-[11px] text-faint",
							children: n.preview
						})]
					}, n.id))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-sm text-danger",
				children: error
			}) : null, !active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "No note selected",
				body: "Create a note to start writing."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 border-b border-line px-3 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: title,
							onChange: (e) => setTitle(e.target.value),
							className: "min-w-0 flex-1 bg-transparent font-display text-lg outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: folderId || "",
							onChange: async (e) => {
								const id = e.target.value || null;
								if (active) await moveNoteFn({ data: {
									id: active,
									folderId: id
								} });
								setFolderId(id);
								await refresh();
							},
							className: "rounded-lg border border-line bg-surface-1 px-2 py-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "No folder"
							}), folders.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: f.id,
								children: f.name
							}, f.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							onClick: async () => {
								if (!active) return;
								await updateNoteFn({ data: {
									id: active,
									pinned: true
								} });
								await refresh();
							},
							children: "Pin"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							onClick: async () => {
								if (!active) return;
								const out = decode(await exportNoteFn({ data: { id: active } }));
								useOs.getState().openApp("editor", { path: out.path });
							},
							children: "Export md"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							danger: true,
							onClick: async () => {
								if (!active) return;
								await deleteNoteFn({ data: { id: active } });
								setActive(null);
								await refresh();
							},
							children: "Delete"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: content,
					onChange: (e) => setContent(e.target.value),
					className: "min-h-0 flex-1 resize-none bg-transparent p-4 outline-none",
					placeholder: "Write in markdown. Link notes with [[Title]]."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-line px-3 py-2 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-1 text-muted",
							children: "Wiki links"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: wiki.map((t) => {
								const hit = notes.find((n) => n.title.toLowerCase() === t.toLowerCase());
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "rounded bg-surface-2 px-1.5 py-0.5",
									onClick: async () => {
										if (hit) {
											open(hit.id);
											return;
										}
										const n = await createNoteFn({ data: {
											title: t,
											workspaceId,
											content: `# ${t}\n`
										} });
										await refresh();
										await open(n.id);
									},
									children: [
										"[[",
										t,
										"]]",
										hit ? "" : " (missing)"
									]
								}, t);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 text-muted",
							children: "Backlinks"
						}),
						links.backlinks.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mr-2 text-accent-text",
							onClick: () => void open(b.id),
							children: b.title
						}, b.id)),
						!links.backlinks.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-faint",
							children: "None yet"
						}) : null
					]
				})
			] })]
		})]
	});
}
export { NotesApp };

//# sourceMappingURL=Notes-CV85sbZy.js.map