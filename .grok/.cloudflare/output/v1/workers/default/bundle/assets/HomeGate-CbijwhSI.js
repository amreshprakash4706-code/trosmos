import { i as useCurrentUserState } from "./wallpapers-Bo1IemmS.js";
import { n as Wallpaper, r as TrosmosMark, t as LockScreen } from "./LockScreen-Dh6cxPws.js";
import { a as OS_VERSION } from "./core-Bo3BzTQ8.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/os/HomeGate.tsx
var import_jsx_runtime = require_jsx_runtime();
/** Boot splash shown while the signed-in session resolves. */
function BootSplash() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative grid min-h-screen place-items-center px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallpaper, {
			id: "aurora",
			dim: .22
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-strong relative z-10 w-full max-w-sm rounded-3xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto grid size-14 place-items-center rounded-2xl border border-line bg-surface-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrosmosMark, { size: 26 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-2xl",
					children: "Trosmos OS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: ["Starting your workspace · ", OS_VERSION]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto mt-5 h-1 w-32 overflow-hidden rounded-full bg-surface-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-1/2 animate-pulse rounded-full bg-[var(--accent)]" })
				})
			]
		})]
	});
}
/**
* Render `children` only for a signed-in user; resolve the session first,
* otherwise show the lock/sign-in screen. Shared by `/`, `/app/$appId`
* and `/share/$token` so deep links behave exactly like the front door.
*/
function HomeGate({ children }) {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BootSplash, {});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockScreen, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
export { HomeGate as t };

//# sourceMappingURL=HomeGate-CbijwhSI.js.map