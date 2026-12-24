import { useEffect, useState } from "react";
import { A as createNoteFolderFn, B as deleteNoteFolderFn, Kt as updateNoteFn, P as decode, Z as getNoteFn, _t as noteFoldersFn, gt as moveNoteFn, k as createNoteFn, ot as listNotesFn, q as exportNoteFn, vt as noteLinksFn, z as deleteNoteFn } from "./HomeGate-D0xkt2Ty.js";
import { t as extractWikiLinks } from "./wiki-Cl20Rhcq.js";
import { c as isBrowserOnline, l as useOs, s as enqueueLocal } from "./Desktop-Dz6E-ybx.js";
import { i as errMsg, n as GhostBtn, r as Toolbar, t as Empty } from "./ui-EtgxDPp0.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/apps/Notes.tsx
function NotesApp({ payload }) {
	const workspaceId = useOs((s) => s.workspaceId);
	const [notes, setNotes] = useState([]);
	const [folders, setFolders] = useState([]);
	const [folderId, setFolderId] = useState(null);
	const [active, setActive] = useState(null);
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const [error, setError] = useState(null);
	const [q, setQ] = useState("");
	const [links, setLinks] = useState({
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
	useEffect(() => {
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
	useEffect(() => {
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
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ jsxs("aside", {
			className: "flex w-52 shrink-0 flex-col border-r border-line",
			children: [
				/* @__PURE__ */ jsxs(Toolbar, { children: [/* @__PURE__ */ jsx(GhostBtn, {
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
				}), /* @__PURE__ */ jsx(GhostBtn, {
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
				/* @__PURE__ */ jsxs("div", {
					className: "border-b border-line px-2 py-1",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: `block w-full rounded-lg px-2 py-1 text-left text-xs ${!folderId ? "bg-surface-2" : "text-muted"}`,
						onClick: () => setFolderId(null),
						children: "All notes"
					}), folders.map((f) => /* @__PURE__ */ jsxs("div", {
						className: "flex items-center",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							className: `min-w-0 flex-1 truncate rounded-lg px-2 py-1 text-left text-xs ${folderId === f.id ? "bg-surface-2" : "text-muted"}`,
							onClick: () => setFolderId(f.id),
							children: f.path
						}), /* @__PURE__ */ jsx("button", {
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
				/* @__PURE__ */ jsx("input", {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Filter notes",
					className: "m-2 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "min-h-0 flex-1 overflow-auto",
					children: filtered.map((n) => /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => void open(n.id),
						className: `block w-full px-3 py-2 text-left hover:bg-surface-1 ${active === n.id ? "bg-surface-2" : ""}`,
						children: [/* @__PURE__ */ jsx("div", {
							className: "truncate text-sm",
							children: n.title
						}), /* @__PURE__ */ jsx("div", {
							className: "truncate text-[11px] text-faint",
							children: n.preview
						})]
					}, n.id))
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [error ? /* @__PURE__ */ jsx("p", {
				className: "px-3 text-sm text-danger",
				children: error
			}) : null, !active ? /* @__PURE__ */ jsx(Empty, {
				title: "No note selected",
				body: "Create a note to start writing."
			}) : /* @__PURE__ */ jsxs(Fragment, { children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 border-b border-line px-3 py-2",
					children: [
						/* @__PURE__ */ jsx("input", {
							value: title,
							onChange: (e) => setTitle(e.target.value),
							className: "min-w-0 flex-1 bg-transparent font-display text-lg outline-none"
						}),
						/* @__PURE__ */ jsxs("select", {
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
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: "No folder"
							}), folders.map((f) => /* @__PURE__ */ jsx("option", {
								value: f.id,
								children: f.name
							}, f.id))]
						}),
						/* @__PURE__ */ jsx(GhostBtn, {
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
						/* @__PURE__ */ jsx(GhostBtn, {
							onClick: async () => {
								if (!active) return;
								const out = decode(await exportNoteFn({ data: { id: active } }));
								useOs.getState().openApp("editor", { path: out.path });
							},
							children: "Export md"
						}),
						/* @__PURE__ */ jsx(GhostBtn, {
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
				/* @__PURE__ */ jsx("textarea", {
					value: content,
					onChange: (e) => setContent(e.target.value),
					className: "min-h-0 flex-1 resize-none bg-transparent p-4 outline-none",
					placeholder: "Write in markdown. Link notes with [[Title]]."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "border-t border-line px-3 py-2 text-xs",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "mb-1 text-muted",
							children: "Wiki links"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "flex flex-wrap gap-1",
							children: wiki.map((t) => {
								const hit = notes.find((n) => n.title.toLowerCase() === t.toLowerCase());
								return /* @__PURE__ */ jsxs("button", {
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
						/* @__PURE__ */ jsx("div", {
							className: "mt-2 text-muted",
							children: "Backlinks"
						}),
						links.backlinks.map((b) => /* @__PURE__ */ jsx("button", {
							type: "button",
							className: "mr-2 text-accent-text",
							onClick: () => void open(b.id),
							children: b.title
						}, b.id)),
						!links.backlinks.length ? /* @__PURE__ */ jsx("span", {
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
