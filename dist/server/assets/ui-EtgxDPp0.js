import { jsx, jsxs } from "react/jsx-runtime";
// src/apps/ui.tsx
function Empty({ title, body, action }) {
	return /* @__PURE__ */ jsx("div", {
		className: "grid h-full place-items-center p-6 text-center",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-sm space-y-2",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "font-display text-lg",
					children: title
				}),
				body ? /* @__PURE__ */ jsx("p", {
					className: "text-sm text-muted",
					children: body
				}) : null,
				action
			]
		})
	});
}
function Toolbar({ children }) {
	return /* @__PURE__ */ jsx("div", {
		className: "flex flex-wrap items-center gap-2 border-b border-line px-3 py-2 text-sm",
		children
	});
}
function GhostBtn({ children, onClick, danger, disabled, type = "button" }) {
	return /* @__PURE__ */ jsx("button", {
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
