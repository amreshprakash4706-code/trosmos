import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { l as useOs, t as DesktopShell } from "./Desktop-BqanUDjr.js";
import { t as HomeGate } from "./HomeGate-CinQuiI8.js";
import { t as APP_BY_ID } from "./catalog-DvpCXZaR.js";
import { t as Empty } from "./ui-EtgxDPp0.js";
import { r as Route } from "./router-C8DSG4Gh.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/routes/app/$appId.tsx?tsr-split=component
/**
* Deep link into a Trosmos app, e.g. `/app/files?path=/Home/Documents`
* or `/app/settings`. Unknown apps get a real not-found state instead of
* a silently blank desktop.
*/
function AppDeepLink() {
	const { appId } = Route.useParams();
	const { path } = Route.useSearch();
	const opened = useRef(null);
	const known = Boolean(APP_BY_ID[appId]);
	const layoutReady = useOs((s) => s.layoutReady);
	useEffect(() => {
		if (!known || !layoutReady || opened.current === appId) return;
		opened.current = appId;
		useOs.getState().openApp(appId, path ? { path } : void 0);
	}, [
		appId,
		known,
		path,
		layoutReady
	]);
	if (!known) return /* @__PURE__ */ jsx(HomeGate, { children: /* @__PURE__ */ jsx("main", {
		className: "grid min-h-screen place-items-center px-6",
		children: /* @__PURE__ */ jsxs("div", {
			className: "w-full max-w-sm space-y-4 text-center",
			children: [/* @__PURE__ */ jsx(Empty, {
				title: "No such app",
				body: `Trosmos has no app called “${appId}”.`
			}), /* @__PURE__ */ jsx(Link, {
				to: "/",
				className: "text-sm underline underline-offset-4",
				children: "Back to your desktop"
			})]
		})
	}) });
	return /* @__PURE__ */ jsx(HomeGate, { children: /* @__PURE__ */ jsx(DesktopShell, {}) });
}
export { AppDeepLink as component };
