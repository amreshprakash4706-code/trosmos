import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
// node_modules/@tanstack/react-router/dist/esm/utils.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* React.use if available (React 19+), undefined otherwise.
*/
var reactUse = "use" in import_react ? import_react.use : void 0;
var useLayoutEffect = import_react.useEffect;
// node_modules/@tanstack/react-router/dist/esm/routerContext.js
var routerContext = import_react.createContext(null);
// node_modules/@tanstack/react-router/dist/esm/useRouter.js
/**
* Access the current TanStack Router instance from React context.
* Must be used within a `RouterProvider`.
*
* Options:
* - `warn`: Log a warning if no router context is found (default: true).
*
* @returns The registered router instance.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useRouterHook
*/
function useRouter(opts) {
	const value = import_react.useContext(routerContext);
	if (!value);
	return value;
}
export { useLayoutEffect as i, routerContext as n, reactUse as r, useRouter as t };

//# sourceMappingURL=useRouter-B_wFGS1K.js.map