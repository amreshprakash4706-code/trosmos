import { n as createFileRoute, t as lazyRouteComponent } from "./lazyRouteComponent-C2uNwoII.js";
// src/routes/app/$appId.tsx
var $$splitComponentImporter = () => import("./_appId-TeId7HSE.js");
var Route = createFileRoute("/app/$appId")({
	validateSearch: (search) => ({ path: typeof search.path === "string" && search.path.length <= 1024 ? search.path : void 0 }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
/**
* Deep link into a Trosmos app, e.g. `/app/files?path=/Home/Documents`
* or `/app/settings`. Unknown apps get a real not-found state instead of
* a silently blank desktop.
*/
export { Route as t };

//# sourceMappingURL=_appId-m1ApTVdQ.js.map