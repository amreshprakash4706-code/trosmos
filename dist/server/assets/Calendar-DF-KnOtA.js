import { useEffect, useMemo, useState } from "react";
import { addDays, addMonths, addWeeks, endOfMonth, endOfWeek, format, isSameDay, startOfMonth, startOfWeek } from "date-fns";
import { E as createEventFn, L as deleteEventFn, Wt as updateEventFn, jt as safeArray, rt as listEventsExpandedFn, ut as listTodosFn } from "./HomeGate-D0xkt2Ty.js";
import { i as errMsg, n as GhostBtn, r as Toolbar } from "./ui-EtgxDPp0.js";
import { l as useOs } from "./Desktop-Dz6E-ybx.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/apps/Calendar.tsx
function CalendarApp({ payload }) {
	const [cursor, setCursor] = useState(/* @__PURE__ */ new Date());
	const [view, setView] = useState("month");
	const [events, setEvents] = useState([]);
	const [title, setTitle] = useState("");
	const [when, setWhen] = useState(format(/* @__PURE__ */ new Date(), "yyyy-MM-dd'T'HH:mm"));
	const [remind, setRemind] = useState("15");
	const [repeat, setRepeat] = useState("");
	const [error, setError] = useState(null);
	const [todos, setTodos] = useState([]);
	const range = useMemo(() => {
		if (view === "day") return {
			from: new Date(cursor),
			to: addDays(cursor, 1)
		};
		if (view === "week") return {
			from: startOfWeek(cursor),
			to: endOfWeek(cursor)
		};
		return {
			from: startOfWeek(startOfMonth(cursor)),
			to: endOfWeek(endOfMonth(cursor))
		};
	}, [cursor, view]);
	async function refresh() {
		try {
			setEvents(await safeArray(() => listEventsExpandedFn({ data: {
				from: range.from.toISOString(),
				to: addDays(range.to, 1).toISOString()
			} })));
			setTodos(await safeArray(() => listTodosFn({ data: {} }), []));
		} catch (e) {
			setError(errMsg(e));
		}
	}
	useEffect(() => {
		refresh();
	}, [range.from.toISOString(), range.to.toISOString()]);
	const days = [];
	for (let d = new Date(range.from); d <= range.to; d = addDays(d, 1)) days.push(new Date(d));
	function step(dir) {
		if (view === "day") setCursor(addDays(cursor, dir));
		else if (view === "week") setCursor(addWeeks(cursor, dir));
		else setCursor(addMonths(cursor, dir));
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ jsxs(Toolbar, { children: [
				/* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => step(-1),
					children: "Prev"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "font-display text-sm",
					children: format(cursor, "MMMM yyyy")
				}),
				/* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => step(1),
					children: "Next"
				}),
				/* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => setCursor(/* @__PURE__ */ new Date()),
					children: "Today"
				}),
				[
					"month",
					"week",
					"day"
				].map((v) => /* @__PURE__ */ jsx(GhostBtn, {
					onClick: () => setView(v),
					children: v
				}, v))
			] }),
			/* @__PURE__ */ jsxs("form", {
				className: "flex flex-wrap gap-2 border-b border-line px-3 py-2",
				onSubmit: async (e) => {
					e.preventDefault();
					if (!title.trim()) return;
					try {
						await createEventFn({ data: {
							title,
							startsAt: new Date(when).toISOString(),
							remindMinutes: remind ? Number(remind) : null,
							recurrence: repeat || null
						} });
						setTitle("");
						await refresh();
					} catch (err) {
						setError(errMsg(err));
					}
				},
				children: [
					/* @__PURE__ */ jsx("input", {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						placeholder: "New event",
						className: "min-w-0 flex-1 rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm"
					}),
					/* @__PURE__ */ jsx("input", {
						type: "datetime-local",
						value: when,
						onChange: (e) => setWhen(e.target.value),
						className: "rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm"
					}),
					/* @__PURE__ */ jsxs("select", {
						value: remind,
						onChange: (e) => setRemind(e.target.value),
						className: "rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm",
						children: [
							/* @__PURE__ */ jsx("option", {
								value: "",
								children: "No reminder"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "5",
								children: "5 min"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "15",
								children: "15 min"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "30",
								children: "30 min"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "60",
								children: "1 hour"
							})
						]
					}),
					/* @__PURE__ */ jsxs("select", {
						value: repeat,
						onChange: (e) => setRepeat(e.target.value),
						className: "rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm",
						children: [
							/* @__PURE__ */ jsx("option", {
								value: "",
								children: "Once"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "daily",
								children: "Daily"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "weekly",
								children: "Weekly"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "monthly",
								children: "Monthly"
							})
						]
					}),
					/* @__PURE__ */ jsx(GhostBtn, {
						type: "submit",
						children: "Add"
					})
				]
			}),
			error ? /* @__PURE__ */ jsx("p", {
				className: "px-3 text-sm text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ jsx("div", {
				className: `min-h-0 flex-1 overflow-auto p-2 ${view === "month" ? "grid grid-cols-7 gap-1" : "space-y-2"}`,
				children: view === "month" ? days.map((d) => {
					const dayEvents = events.filter((ev) => isSameDay(new Date(ev.starts_at), d));
					const dayTodos = todos.filter((t) => t.due_at && isSameDay(new Date(t.due_at), d));
					return /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => {
							setCursor(d);
							setView("day");
						},
						className: `min-h-20 rounded-xl border border-line p-1.5 text-left hover:bg-surface-1 ${isSameDay(d, /* @__PURE__ */ new Date()) ? "ring-1 ring-[var(--accent)]" : ""}`,
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "text-[11px] text-muted",
								children: format(d, "d")
							}),
							dayEvents.slice(0, 3).map((ev) => /* @__PURE__ */ jsx("div", {
								className: `truncate rounded bg-[var(--accent)]/30 px-1 text-[10px] ${payload?.eventId && ev.id.startsWith(payload.eventId) ? "ring-1 ring-white" : ""}`,
								children: ev.title
							}, ev.id)),
							dayTodos.slice(0, 2).map((t) => /* @__PURE__ */ jsx("div", {
								className: "truncate text-[10px] text-amber-200",
								onClick: (e) => {
									e.stopPropagation();
									useOs.getState().openApp("tasks", { taskId: t.id });
								},
								children: t.title
							}, t.id))
						]
					}, d.toISOString());
				}) : days.map((d) => /* @__PURE__ */ jsxs("section", {
					className: "rounded-xl border border-line p-3",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "mb-2 font-display text-sm",
							children: format(d, "EEEE d MMM")
						}),
						events.filter((ev) => isSameDay(new Date(ev.starts_at), d)).map((ev) => {
							const occurrence = ev.id.includes(":");
							return /* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between py-1 text-sm",
								children: [/* @__PURE__ */ jsxs("span", { children: [
									format(new Date(ev.starts_at), "HH:mm"),
									" · ",
									ev.title,
									ev.remind_minutes ? ` · remind ${ev.remind_minutes}m` : "",
									occurrence ? " · recurring" : ""
								] }), /* @__PURE__ */ jsxs("span", {
									className: "flex gap-1",
									children: [!occurrence ? /* @__PURE__ */ jsx(GhostBtn, {
										onClick: async () => {
											const next = window.prompt("Rename event", ev.title);
											if (!next) return;
											await updateEventFn({ data: {
												id: ev.id,
												title: next
											} });
											await refresh();
										},
										children: "Edit"
									}) : null, !occurrence ? /* @__PURE__ */ jsx(GhostBtn, {
										danger: true,
										onClick: async () => {
											await deleteEventFn({ data: { id: ev.id } });
											await refresh();
										},
										children: "Delete"
									}) : /* @__PURE__ */ jsx("span", {
										className: "text-[11px] text-faint",
										children: "occurrence"
									})]
								})]
							}, ev.id);
						}),
						todos.filter((t) => t.due_at && isSameDay(new Date(t.due_at), d)).map((t) => /* @__PURE__ */ jsxs("button", {
							type: "button",
							className: "block text-xs text-amber-200",
							onClick: () => useOs.getState().openApp("tasks", { taskId: t.id }),
							children: ["Task · ", t.title]
						}, t.id))
					]
				}, d.toISOString()))
			})
		]
	});
}
export { CalendarApp };
