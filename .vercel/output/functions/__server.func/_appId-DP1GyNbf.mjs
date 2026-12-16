import { __toESM } from "./_runtime.mjs";
import { Link } from "./_libs/@tanstack/react-router+[2...].mjs";
import { require_react } from "./_libs/react.mjs";
import { DesktopShell, useOs } from "./_ssr/Desktop-DI2j1Ulp.mjs";
import { HomeGate } from "./_ssr/HomeGate-RmCxRKb9.mjs";
import { APP_BY_ID } from "./_ssr/catalog-CoQKWHV7.mjs";
import { Empty } from "./_ssr/ui-DgpG2vV4.mjs";
import { Route$2 } from "./_ssr/router-DMEZwyjI.mjs";
import { require_jsx_runtime } from "./_libs/react2.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_appId-DP1GyNbf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Deep link into a Trosmos app, e.g. `/app/files?path=/Home/Documents`
* or `/app/settings`. Unknown apps get a real not-found state instead of
* a silently blank desktop.
*/
function AppDeepLink() {
	const { appId } = Route$2.useParams();
	const { path } = Route$2.useSearch();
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
