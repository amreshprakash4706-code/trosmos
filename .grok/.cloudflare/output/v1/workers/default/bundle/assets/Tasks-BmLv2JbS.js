import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { A as createTodoFn, F as deleteEventFn, Gt as updateTodoFn, J as filterTodosFn, S as completeRecurringFn, ct as listTodosFn, w as createEventFn, z as deleteTodoFn } from "./api-BX-zDPjQ.js";
import { r as isBrowserOnline, t as enqueueLocal } from "./offline-Csf6tLLW.js";
import { i as errMsg, n as GhostBtn, r as Toolbar, t as Empty } from "./ui-DfrYH4Ob.js";
import { n as useOs } from "./store-ClkXN1kM.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/apps/Tasks.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var COLS = [
	{
		id: "todo",
		label: "To do"
	},
	{
		id: "in_progress",
		label: "Doing"
	},
	{
		id: "done",
		label: "Done"
	}
];
function TasksApp({ payload }) {
	const workspaceId = useOs((s) => s.workspaceId);
	const [todos, setTodos] = (0, import_react.useState)([]);
	const [title, setTitle] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [view, setView] = (0, import_react.useState)("list");
	const [recurrence, setRecurrence] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	async function refresh() {
		try {
			if (filter === "all" || filter === "open" || filter === "done" || filter === "high") setTodos(await listTodosFn({ data: { workspaceId } }));
			else setTodos(await filterTodosFn({ data: {
				due: filter === "overdue" || filter === "today" || filter === "upcoming" ? filter : void 0,
				workspaceId
			} }));
		} catch (e) {
			setError(errMsg(e));
		}
	}
	(0, import_react.useEffect)(() => {
		refresh();
	}, [workspaceId, filter]);
	const roots = todos.filter((t) => {
		if (filter === "open") return t.status !== "done";
		if (filter === "done") return t.status === "done";
		if (filter === "high") return t.priority === "high" || t.priority === "urgent";
		return true;
	}).filter((t) => !t.parent_id);
	async function patchTodo(id, data) {
		if (!isBrowserOnline()) {
			await enqueueLocal("todo.update", data);
			return;
		}
		await updateTodoFn({ data });
	}
	async function complete(todo) {
		if (todo.recurrence && todo.status !== "done") await completeRecurringFn({ data: { id: todo.id } });
		else await patchTodo(todo.id, {
			id: todo.id,
			status: todo.status === "done" ? "todo" : "done"
		});
		await refresh();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toolbar, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex min-w-0 flex-1 gap-2",
					onSubmit: async (e) => {
						e.preventDefault();
						if (!title.trim()) return;
						try {
							if (!isBrowserOnline()) await enqueueLocal("todo.create", {
								title,
								workspaceId,
								recurrence: recurrence || null
							});
							else await createTodoFn({ data: {
								title,
								workspaceId,
								recurrence: recurrence || null
							} });
							setTitle("");
							await refresh();
						} catch (err) {
							setError(errMsg(err));
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "Add a task",
							className: "min-w-0 flex-1 rounded-lg border border-line bg-surface-1 px-3 py-1.5 text-sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: recurrence,
							onChange: (e) => setRecurrence(e.target.value),
							className: "rounded-lg border border-line bg-surface-1 px-2 py-1 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Once"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "daily",
									children: "Daily"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "weekly",
									children: "Weekly"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "monthly",
									children: "Monthly"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							type: "submit",
							children: "Add"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => setView(view === "list" ? "kanban" : "list"),
					children: view
				}),
				[
					"all",
					"open",
					"done",
					"high",
					"overdue",
					"today",
					"upcoming"
				].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: () => setFilter(f),
					children: f
				}, f))
			] }),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-sm text-danger",
				children: error
			}) : null,
			view === "kanban" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid min-h-0 flex-1 grid-cols-3 gap-2 overflow-auto p-3",
				children: COLS.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "kanban-col rounded-xl border border-line bg-surface-1 p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-2 text-xs uppercase text-faint",
						children: col.label
					}), roots.filter((t) => t.status === col.id).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "mb-2 rounded-lg bg-surface-1 p-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: t.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 flex flex-wrap gap-1",
							children: COLS.filter((c) => c.id !== t.status).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded bg-surface-2 px-1 text-[10px]",
								onClick: async () => {
									if (c.id === "done") await complete(t);
									else await patchTodo(t.id, {
										id: t.id,
										status: c.id
									});
									await refresh();
								},
								children: c.label
							}, c.id))
						})]
					}, t.id))]
				}, col.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-auto p-3 space-y-2",
				children: [!roots.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
					title: "No tasks",
					body: "Add a task or ask Trosmos AI to capture one."
				}) : null, roots.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskRow, {
					todo: t,
					highlight: payload?.taskId === t.id,
					childrenTodos: todos.filter((c) => c.parent_id === t.id),
					onChange: refresh,
					onComplete: complete,
					onPatch: patchTodo
				}, t.id))]
			})
		]
	});
}
function TaskRow({ todo, childrenTodos, onChange, onComplete, onPatch, highlight }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-xl border border-line bg-surface-1 p-3 ${highlight ? "ring-1 ring-[var(--accent)]" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: todo.status === "done",
					onChange: () => void onComplete(todo),
					className: "mt-1 size-4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `text-sm ${todo.status === "done" ? "text-muted line-through" : ""}`,
						children: todo.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex flex-wrap gap-2 text-[11px] text-faint",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-surface-2 px-1.5 py-0.5",
								children: todo.priority
							}),
							todo.due_at ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["due ", new Date(todo.due_at).toLocaleString()] }) : null,
							todo.recurrence ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["repeats ", todo.recurrence] }) : null,
							todo.calendar_event_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "on calendar" }) : null
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: todo.recurrence || "",
					onChange: async (e) => {
						await onPatch(todo.id, {
							id: todo.id,
							recurrence: e.target.value || null
						});
						await onChange();
					},
					className: "rounded border border-line bg-surface-1 px-1 text-[11px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Once"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "daily",
							children: "Daily"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "weekly",
							children: "Weekly"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "monthly",
							children: "Monthly"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: async () => {
						const name = window.prompt("Subtask");
						if (!name) return;
						await createTodoFn({ data: {
							title: name,
							parentId: todo.id
						} });
						await onChange();
					},
					children: "Sub"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: async () => {
						const due = window.prompt("Due date (YYYY-MM-DDTHH:mm)", (/* @__PURE__ */ new Date()).toISOString().slice(0, 16));
						if (!due) return;
						await onPatch(todo.id, {
							id: todo.id,
							dueAt: new Date(due).toISOString(),
							remindAt: (/* @__PURE__ */ new Date(new Date(due).getTime() - 9e5)).toISOString()
						});
						await createEventFn({ data: {
							title: todo.title,
							startsAt: new Date(due).toISOString(),
							todoId: todo.id,
							remindMinutes: 15
						} });
						await onChange();
					},
					children: "Schedule"
				}),
				todo.calendar_event_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: async () => {
						await deleteEventFn({ data: { id: todo.calendar_event_id } });
						await onChange();
					},
					children: "Unschedule"
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					danger: true,
					onClick: async () => {
						await deleteTodoFn({ data: { id: todo.id } });
						await onChange();
					},
					children: "Delete"
				})
			]
		}), childrenTodos.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 ml-6 space-y-1",
			children: childrenTodos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-center gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: c.status === "done",
					onChange: async () => {
						await onPatch(c.id, {
							id: c.id,
							status: c.status === "done" ? "todo" : "done"
						});
						await onChange();
					}
				}), c.title]
			}, c.id))
		}) : null]
	});
}
export { TasksApp };

//# sourceMappingURL=Tasks-BmLv2JbS.js.map