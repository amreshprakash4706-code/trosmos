import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/apps/ui.tsx
var import_jsx_runtime = require_jsx_runtime();
function Empty({ title, body, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center p-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-sm space-y-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-lg",
					children: title
				}),
				body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: body
				}) : null,
				action
			]
		})
	});
}
function Toolbar({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap items-center gap-2 border-b border-line px-3 py-2 text-sm",
		children
	});
}
function GhostBtn({ children, onClick, danger, disabled, type = "button" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		disabled,
		onClick,
		className: `rounded-lg px-2.5 py-1.5 text-sm transition-colors disabled:opacity-40 ${danger ? "text-danger hover:bg-danger-soft" : "text-fg/85 hover:bg-surface-2"}`,
		children
	});
}
function errMsg(e) {
	if (e instanceof Error) return e.message;
	return "Something went wrong";
}
export { errMsg as i, GhostBtn as n, Toolbar as r, Empty as t };

//# sourceMappingURL=ui-DfrYH4Ob.js.map