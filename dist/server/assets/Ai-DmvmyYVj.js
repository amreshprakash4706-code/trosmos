import { useEffect, useRef, useState } from "react";
import { P as decode, a as aiChatFn, c as aiConversationsFn, d as aiUpdateConvFn, jt as safeArray, l as aiDeleteConvFn, o as aiConfirmFn, p as asArray, s as aiConversationFn, u as aiStatusFn } from "./HomeGate-D0xkt2Ty.js";
import { i as errMsg, n as GhostBtn, t as Empty } from "./ui-EtgxDPp0.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/apps/Ai.tsx
function truthy(v) {
	return v === true || v === "t" || v === 1 || v === "true";
}
function AiApp() {
	const [status, setStatus] = useState(null);
	const [convos, setConvos] = useState([]);
	const [cid, setCid] = useState(null);
	const [msgs, setMsgs] = useState([]);
	const [input, setInput] = useState("");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState(null);
	const scroller = useRef(null);
	useEffect(() => {
		aiStatusFn().then(setStatus);
		safeArray(aiConversationsFn).then((c) => setConvos(c));
	}, []);
	useEffect(() => {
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
			setConvos(await safeArray(aiConversationsFn));
		} catch (e) {
			setError(errMsg(e));
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ jsxs("aside", {
			className: "hidden w-44 shrink-0 flex-col border-r border-line md:flex",
			children: [/* @__PURE__ */ jsx(GhostBtn, {
				onClick: () => {
					setCid(null);
					setMsgs([]);
				},
				children: "New chat"
			}), /* @__PURE__ */ jsx("div", {
				className: "min-h-0 flex-1 overflow-auto",
				children: convos.map((c) => /* @__PURE__ */ jsx("div", {
					className: `flex items-center ${cid === c.id ? "bg-surface-2" : ""}`,
					children: /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: async () => {
							setCid(c.id);
							const full = await aiConversationFn({ data: { id: c.id } });
							setMsgs(asArray(full.messages).map((m) => ({
								role: m.role === "assistant" ? "assistant" : "user",
								text: m.content
							})));
						},
						className: "min-w-0 flex-1 truncate px-3 py-2 text-left text-sm hover:bg-surface-1",
						children: [truthy(c.pinned) ? "📌 " : "", c.title || "Chat"]
					})
				}, c.id))
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "border-b border-line px-3 py-2 text-xs text-muted",
					children: [status?.configured ? `Connected · ${status.model} · tools: search, calendar range, task filters, batch files` : "AI is unavailable in this environment — the server has no Gemini key.", cid ? /* @__PURE__ */ jsxs("span", {
						className: "ml-2 inline-flex gap-1",
						children: [
							/* @__PURE__ */ jsx(GhostBtn, {
								onClick: async () => {
									if (!cid) return;
									const cur = convos.find((c) => c.id === cid);
									await aiUpdateConvFn({ data: {
										id: cid,
										pinned: !truthy(cur?.pinned)
									} });
									setConvos(await safeArray(aiConversationsFn));
								},
								children: "Pin"
							}),
							/* @__PURE__ */ jsx(GhostBtn, {
								onClick: async () => {
									if (!cid) return;
									const name = window.prompt("Conversation name", convos.find((c) => c.id === cid)?.title || "");
									if (!name) return;
									await aiUpdateConvFn({ data: {
										id: cid,
										title: name
									} });
									setConvos(await safeArray(aiConversationsFn));
								},
								children: "Rename"
							}),
							/* @__PURE__ */ jsx(GhostBtn, {
								onClick: async () => {
									if (!cid) return;
									await aiDeleteConvFn({ data: { id: cid } });
									setCid(null);
									setMsgs([]);
									setConvos(await safeArray(aiConversationsFn));
								},
								children: "Delete"
							})
						]
					}) : null]
				}),
				/* @__PURE__ */ jsxs("div", {
					ref: scroller,
					className: "min-h-0 flex-1 space-y-3 overflow-auto p-3",
					children: [
						!msgs.length ? /* @__PURE__ */ jsx(Empty, {
							title: "Trosmos AI",
							body: "Ask to inspect files, draft a note, filter tasks, or search a calendar range. Mutating tools will ask before they run."
						}) : null,
						msgs.map((m, i) => /* @__PURE__ */ jsxs("article", {
							className: `max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-[var(--accent)]/30" : "bg-surface-1"}`,
							children: [/* @__PURE__ */ jsx("div", {
								className: "whitespace-pre-wrap",
								children: m.text
							}), asArray(m.pending).map((p) => /* @__PURE__ */ jsxs("div", {
								className: "mt-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-2",
								children: [/* @__PURE__ */ jsx("div", {
									className: "text-xs text-amber-100",
									children: String(p.summary || p.tool)
								}), /* @__PURE__ */ jsxs("div", {
									className: "mt-1 flex gap-2",
									children: [/* @__PURE__ */ jsx(GhostBtn, {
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
									}), /* @__PURE__ */ jsx(GhostBtn, {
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
						busy ? /* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted",
							children: "Thinking…"
						}) : null,
						error ? /* @__PURE__ */ jsx("p", {
							className: "text-sm text-danger",
							children: error
						}) : null
					]
				}),
				/* @__PURE__ */ jsxs("form", {
					className: "flex gap-2 border-t border-line p-2",
					onSubmit: (e) => {
						e.preventDefault();
						send();
					},
					children: [/* @__PURE__ */ jsx("input", {
						id: "ai-input",
						value: input,
						onChange: (e) => setInput(e.target.value),
						placeholder: "Ask Trosmos…",
						className: "min-w-0 flex-1 rounded-xl border border-line bg-surface-1 px-3 py-2 text-sm outline-none"
					}), /* @__PURE__ */ jsx(GhostBtn, {
						type: "submit",
						children: "Send"
					})]
				})
			]
		})]
	});
}
export { AiApp };
