import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { i as Link } from "./lazyRouteComponent-C2uNwoII.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { t as DesktopShell } from "./Desktop-B3YIMF-_.js";
import { t as HomeGate } from "./HomeGate-CbijwhSI.js";
import { n as useOs } from "./store-ClkXN1kM.js";
import { t as APP_BY_ID } from "./catalog-BcpGZC0Q.js";
import { t as Empty } from "./ui-DfrYH4Ob.js";
import { t as Route } from "./_appId-m1ApTVdQ.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/routes/app/$appId.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Deep link into a Trosmos app, e.g. `/app/files?path=/Home/Documents`
* or `/app/settings`. Unknown apps get a real not-found state instead of
* a silently blank desktop.
*/
function AppDeepLink() {
	const { appId } = Route.useParams();
	const { path } = Route.useSearch();
	const opened = (0, import_react.useRef)(null);
	const known = Boolean(APP_BY_ID[appId]);
	const layoutReady = useOs((s) => s.layoutReady);
	(0, import_react.useEffect)(() => {
		if (!known || !layoutReady || opened.current === appId) return;
		opened.current = appId;
		useOs.getState().openApp(appId, path ? { path } : void 0);
	}, [
		appId,
		known,
		path,
		layoutReady
	]);
	if (!known) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm space-y-4 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "No such app",
				body: `Trosmos has no app called “${appId}”.`
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "text-sm underline underline-offset-4",
				children: "Back to your desktop"
			})]
		})
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopShell, {}) });
}
export { AppDeepLink as component };

//# sourceMappingURL=_appId-TeId7HSE.js.map