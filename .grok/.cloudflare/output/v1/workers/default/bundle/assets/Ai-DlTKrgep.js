import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { M as decode, a as aiConfirmFn, c as aiDeleteConvFn, i as aiChatFn, l as aiStatusFn, o as aiConversationFn, s as aiConversationsFn, u as aiUpdateConvFn } from "./api-BX-zDPjQ.js";
import { i as errMsg, n as GhostBtn, t as Empty } from "./ui-DfrYH4Ob.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/apps/Ai.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function truthy(v) {
	return v === true || v === "t" || v === 1 || v === "true";
}
function AiApp() {
	const [status, setStatus] = (0, import_react.useState)(null);
	const [convos, setConvos] = (0, import_react.useState)([]);
	const [cid, setCid] = (0, import_react.useState)(null);
	const [msgs, setMsgs] = (0, import_react.useState)([]);
	const [input, setInput] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const scroller = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		aiStatusFn().then(setStatus);
		aiConversationsFn().then((c) => setConvos(c));
	}, []);
	(0, import_react.useEffect)(() => {
		scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
	}, [msgs]);
	async function send() {
		const message = input.trim();
		if (!message || busy) return;
		setInput("");
		setMsgs((m) => [...m, {
			role: "user",
			text: message
		}]);
		setBusy(true);
		setError(null);
		try {
			const res = decode(await aiChatFn({ data: {
				message,
				conversationId: cid
			} }));
			setCid(res.conversationId);
			setMsgs((m) => [...m, {
				role: "assistant",
				text: res.text,
				pending: res.pending
			}]);
			setConvos(await aiConversationsFn());
		} catch (e) {
			setError(errMsg(e));
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "hidden w-44 shrink-0 flex-col border-r border-line md:flex",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
				onClick: () => {
					setCid(null);
					setMsgs([]);
				},
				children: "New chat"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-0 flex-1 overflow-auto",
				children: convos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `flex items-center ${cid === c.id ? "bg-surface-2" : ""}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: async () => {
							setCid(c.id);
							const full = await aiConversationFn({ data: { id: c.id } });
							setMsgs(full.messages.map((m) => ({
								role: m.role === "assistant" ? "assistant" : "user",
								text: m.content
							})));
						},
						className: "min-w-0 flex-1 truncate px-3 py-2 text-left text-sm hover:bg-surface-1",
						children: [truthy(c.pinned) ? "📌 " : "", c.title || "Chat"]
					})
				}, c.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-line px-3 py-2 text-xs text-muted",
					children: [status?.configured ? `Connected · ${status.model} · tools: search, calendar range, task filters, batch files` : "AI is unavailable in this environment — the server has no Gemini key.", cid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-2 inline-flex gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
								onClick: async () => {
									if (!cid) return;
									const cur = convos.find((c) => c.id === cid);
									await aiUpdateConvFn({ data: {
										id: cid,
										pinned: !truthy(cur?.pinned)
									} });
									setConvos(await aiConversationsFn());
								},
								children: "Pin"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
								onClick: async () => {
									if (!cid) return;
									const name = window.prompt("Conversation name", convos.find((c) => c.id === cid)?.title || "");
									if (!name) return;
									await aiUpdateConvFn({ data: {
										id: cid,
										title: name
									} });
									setConvos(await aiConversationsFn());
								},
								children: "Rename"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
								onClick: async () => {
									if (!cid) return;
									await aiDeleteConvFn({ data: { id: cid } });
									setCid(null);
									setMsgs([]);
									setConvos(await aiConversationsFn());
								},
								children: "Delete"
							})
						]
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: scroller,
					className: "min-h-0 flex-1 space-y-3 overflow-auto p-3",
					children: [
						!msgs.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
							title: "Trosmos AI",
							body: "Ask to inspect files, draft a note, filter tasks, or search a calendar range. Mutating tools will ask before they run."
						}) : null,
						msgs.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-[var(--accent)]/30" : "bg-surface-1"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "whitespace-pre-wrap",
								children: m.text
							}), m.pending?.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-amber-100",
									children: String(p.summary || p.tool)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
										onClick: async () => {
											const out = decode(await aiConfirmFn({ data: {
												invocationId: String(p.invocationId),
												allow: true
											} }), {});
											setMsgs((all) => [...all, {
												role: "assistant",
												text: out.summary || `Done — ${String(p.tool || "action")} completed.`
											}]);
										},
										children: "Allow"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
										danger: true,
										onClick: async () => {
											await aiConfirmFn({ data: {
												invocationId: String(p.invocationId),
												allow: false
											} });
											setMsgs((all) => [...all, {
												role: "assistant",
												text: "Denied."
											}]);
										},
										children: "Deny"
									})]
								})]
							}, String(p.invocationId)))]
						}, i)),
						busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "Thinking…"
						}) : null,
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-danger",
							children: error
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex gap-2 border-t border-line p-2",
					onSubmit: (e) => {
						e.preventDefault();
						send();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "ai-input",
						value: input,
						onChange: (e) => setInput(e.target.value),
						placeholder: "Ask Trosmos…",
						className: "min-w-0 flex-1 rounded-xl border border-line bg-surface-1 px-3 py-2 text-sm outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
						type: "submit",
						children: "Send"
					})]
				})
			]
		})]
	});
}
export { AiApp };

//# sourceMappingURL=Ai-DlTKrgep.js.map