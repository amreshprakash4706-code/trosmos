import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { C as focusManager, D as TriangleExclamationPoint, E as useQueryClient, S as timeoutManager, _ as resolveQueryValue, d as isValidTimeout, g as replaceData, m as noop, n as fetchState, o as notifyManager, s as isServer, v as shallowEqualObjects, w as Subscribable, x as timeUntilStale, y as shouldThrowError } from "./query-BEs6SM_5.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
import { i as Layers, n as Sparkles, r as Search, t as AppGlyph } from "./icons-DC7fceBa.js";
import { At as saveLayoutFn, D as createNoteFn, Gt as updateTodoFn, Lt as statsFn, M as decode, Mt as searchHistoryFn, Rt as switchWorkspaceFn, T as createFileFn, V as dismissNotifFn, _t as notificationActionFn, at as listNotificationsFn, ct as listTodosFn, d as applyMutationFn, dt as loadLayoutFn, f as bootOs, ft as markNotifFn, jt as searchFn, kt as saveDesktopFn, qt as workspacesFn, tt as listEventsExpandedFn, ut as loadDesktopFn } from "./api-BX-zDPjQ.js";
import { i as searchApps, n as APP_CATALOG, t as APP_BY_ID } from "./catalog-BcpGZC0Q.js";
import { i as listQueued, n as flushQueue } from "./offline-Csf6tLLW.js";
import { r as matchShortcut, t as formatShortcut } from "./shortcuts-Bllp6yHh.js";
import { n as useOs, t as snapFromPoint } from "./store-ClkXN1kM.js";
import { t as createLucideIcon } from "./createLucideIcon-iY68JYms.js";
import { a as UserButton, i as verifyPin, o as Check, t as patchSettings } from "./settings-sync-Cf3te5wW.js";
import { c as formatBytes, l as formatClock, u as formatLongDate } from "./core-Bo3BzTQ8.js";
import { n as Wallpaper, r as TrosmosMark } from "./LockScreen-Dh6cxPws.js";
import { i as signOut } from "./client-t-yuIf0W.js";
import { r as useCurrentUser } from "./wallpapers-Bo1IemmS.js";
import { r as FileText } from "./image-CoFMpveE.js";
import { t as Trash } from "./trash-CZR3E1XD.js";
import { a as resolveAutoTheme, i as applyTheme } from "./theme-Di6D1FZe.js";
// node_modules/lucide-react/dist/esm/icons/app-window.mjs
var __iconData$24 = {
	name: "app-window",
	size: 24,
	node: [
		["rect", {
			x: "2",
			y: "4",
			width: "20",
			height: "16",
			rx: "2",
			key: "izxlao"
		}],
		["path", {
			d: "M14 4v4",
			key: "o72zus"
		}],
		["path", {
			d: "M18 4v4",
			key: "3b56o8"
		}],
		["path", {
			d: "M2 8h20",
			key: "d11cs7"
		}]
	]
};
__iconData$24.node;
var AppWindow = createLucideIcon(__iconData$24);
// node_modules/lucide-react/dist/esm/icons/bell-off.mjs
var __iconData$23 = {
	name: "bell-off",
	size: 24,
	node: [
		["path", {
			d: "M10.268 21a2 2 0 0 0 3.464 0",
			key: "vwvbt9"
		}],
		["path", {
			d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
			key: "178tsu"
		}],
		["path", {
			d: "m2 2 20 20",
			key: "1ooewy"
		}],
		["path", {
			d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05",
			key: "1hqiys"
		}]
	]
};
__iconData$23.node;
var BellOff = createLucideIcon(__iconData$23);
// node_modules/lucide-react/dist/esm/icons/bell.mjs
var __iconData$22 = {
	name: "bell",
	size: 24,
	node: [["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}], ["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}]]
};
__iconData$22.node;
var Bell = createLucideIcon(__iconData$22);
// node_modules/lucide-react/dist/esm/icons/check-check.mjs
var __iconData$21 = {
	name: "check-check",
	size: 24,
	node: [["path", {
		d: "M18 6 7 17l-5-5",
		key: "116fxf"
	}], ["path", {
		d: "m22 10-7.5 7.5L13 16",
		key: "ke71qq"
	}]]
};
__iconData$21.node;
var CheckCheck = createLucideIcon(__iconData$21);
// node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
var __iconData$20 = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
__iconData$20.node;
var ChevronDown = createLucideIcon(__iconData$20);
// node_modules/lucide-react/dist/esm/icons/circle-check.mjs
var __iconData$19 = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "m16 9-5.5 5.5L8 12",
		key: "xofnsj"
	}]],
	aliases: ["check-circle-2"]
};
__iconData$19.node;
var CircleCheck = createLucideIcon(__iconData$19);
// node_modules/lucide-react/dist/esm/icons/circle-x.mjs
var __iconData$18 = {
	name: "circle-x",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "m15 9-6 6",
			key: "1uzhvr"
		}],
		["path", {
			d: "m9 9 6 6",
			key: "z0biqf"
		}]
	],
	aliases: ["x-circle"]
};
__iconData$18.node;
var CircleX = createLucideIcon(__iconData$18);
// node_modules/lucide-react/dist/esm/icons/combine.mjs
var __iconData$17 = {
	name: "combine",
	size: 24,
	node: [
		["path", {
			d: "M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1",
			key: "1l7d7l"
		}],
		["path", {
			d: "M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1",
			key: "9955pe"
		}],
		["path", {
			d: "m7 15 3 3",
			key: "4hkfgk"
		}],
		["path", {
			d: "m7 21 3-3H5a2 2 0 0 1-2-2v-2",
			key: "1xljwe"
		}],
		["rect", {
			x: "14",
			y: "14",
			width: "7",
			height: "7",
			rx: "1",
			key: "1cdgtw"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "7",
			height: "7",
			rx: "1",
			key: "zi3rio"
		}]
	]
};
__iconData$17.node;
var Combine = createLucideIcon(__iconData$17);
// node_modules/lucide-react/dist/esm/icons/command.mjs
var __iconData$16 = {
	name: "command",
	size: 24,
	node: [["path", {
		d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",
		key: "11bfej"
	}]]
};
__iconData$16.node;
var Command = createLucideIcon(__iconData$16);
// node_modules/lucide-react/dist/esm/icons/corner-down-left.mjs
var __iconData$15 = {
	name: "corner-down-left",
	size: 24,
	node: [["path", {
		d: "M20 4v7a4 4 0 0 1-4 4H4",
		key: "6o5b7l"
	}], ["path", {
		d: "m9 10-5 5 5 5",
		key: "1kshq7"
	}]]
};
__iconData$15.node;
var CornerDownLeft = createLucideIcon(__iconData$15);
// node_modules/lucide-react/dist/esm/icons/delete.mjs
var __iconData$14 = {
	name: "delete",
	size: 24,
	node: [
		["path", {
			d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
			key: "1yo7s0"
		}],
		["path", {
			d: "m12 9 6 6",
			key: "anjzzh"
		}],
		["path", {
			d: "m18 9-6 6",
			key: "1fp51s"
		}]
	]
};
__iconData$14.node;
var Delete = createLucideIcon(__iconData$14);
// node_modules/lucide-react/dist/esm/icons/inbox.mjs
var __iconData$13 = {
	name: "inbox",
	size: 24,
	node: [["polyline", {
		points: "22 12 16 12 14 15 10 15 8 12 2 12",
		key: "o97t9d"
	}], ["path", {
		d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11",
		key: "1gpv7n"
	}]]
};
__iconData$13.node;
var Inbox = createLucideIcon(__iconData$13);
// node_modules/lucide-react/dist/esm/icons/info.mjs
var __iconData$12 = {
	name: "info",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M12 16v-4",
			key: "1dtifu"
		}],
		["path", {
			d: "M12 8h.01",
			key: "e9boi3"
		}]
	]
};
__iconData$12.node;
var Info = createLucideIcon(__iconData$12);
// node_modules/lucide-react/dist/esm/icons/keyboard.mjs
var __iconData$11 = {
	name: "keyboard",
	size: 24,
	node: [
		["path", {
			d: "M10 8h.01",
			key: "1r9ogq"
		}],
		["path", {
			d: "M12 12h.01",
			key: "1mp3jc"
		}],
		["path", {
			d: "M14 8h.01",
			key: "1primd"
		}],
		["path", {
			d: "M16 12h.01",
			key: "1l6xoz"
		}],
		["path", {
			d: "M18 8h.01",
			key: "emo2bl"
		}],
		["path", {
			d: "M6 8h.01",
			key: "x9i8wu"
		}],
		["path", {
			d: "M7 16h10",
			key: "wp8him"
		}],
		["path", {
			d: "M8 12h.01",
			key: "czm47f"
		}],
		["rect", {
			width: "20",
			height: "16",
			x: "2",
			y: "4",
			rx: "2",
			key: "18n3k1"
		}]
	]
};
__iconData$11.node;
var Keyboard = createLucideIcon(__iconData$11);
// node_modules/lucide-react/dist/esm/icons/lock-keyhole.mjs
var __iconData$10 = {
	name: "lock-keyhole",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "16",
			r: "1",
			key: "1au0dj"
		}],
		["rect", {
			x: "3",
			y: "10",
			width: "18",
			height: "12",
			rx: "2",
			key: "6s8ecr"
		}],
		["path", {
			d: "M7 10V7a5 5 0 0 1 10 0v3",
			key: "1pqi11"
		}]
	]
};
__iconData$10.node;
var LockKeyhole = createLucideIcon(__iconData$10);
// node_modules/lucide-react/dist/esm/icons/lock-open.mjs
var __iconData$9 = {
	name: "lock-open",
	size: 24,
	node: [["rect", {
		width: "18",
		height: "11",
		x: "3",
		y: "11",
		rx: "2",
		ry: "2",
		key: "1w4ew1"
	}], ["path", {
		d: "M7 11V7a5 5 0 0 1 9.9-1",
		key: "1mm8w8"
	}]],
	aliases: ["unlock"]
};
__iconData$9.node;
var LockOpen = createLucideIcon(__iconData$9);
// node_modules/lucide-react/dist/esm/icons/log-out.mjs
var __iconData$8 = {
	name: "log-out",
	size: 24,
	node: [
		["path", {
			d: "m16 17 5-5-5-5",
			key: "1bji2h"
		}],
		["path", {
			d: "M21 12H9",
			key: "dn1m92"
		}],
		["path", {
			d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
			key: "1uf3rs"
		}]
	]
};
__iconData$8.node;
var LogOut = createLucideIcon(__iconData$8);
// node_modules/lucide-react/dist/esm/icons/maximize-2.mjs
var __iconData$7 = {
	name: "maximize-2",
	size: 24,
	node: [
		["path", {
			d: "M15 3h6v6",
			key: "1q9fwt"
		}],
		["path", {
			d: "m21 3-7 7",
			key: "1l2asr"
		}],
		["path", {
			d: "m3 21 7-7",
			key: "tjx5ai"
		}],
		["path", {
			d: "M9 21H3v-6",
			key: "wtvkvv"
		}]
	]
};
__iconData$7.node;
var Maximize2 = createLucideIcon(__iconData$7);
// node_modules/lucide-react/dist/esm/icons/minimize-2.mjs
var __iconData$6 = {
	name: "minimize-2",
	size: 24,
	node: [
		["path", {
			d: "m14 10 7-7",
			key: "oa77jy"
		}],
		["path", {
			d: "M20 10h-6V4",
			key: "mjg0md"
		}],
		["path", {
			d: "m3 21 7-7",
			key: "tjx5ai"
		}],
		["path", {
			d: "M4 14h6v6",
			key: "rmj7iw"
		}]
	]
};
__iconData$6.node;
var Minimize2 = createLucideIcon(__iconData$6);
// node_modules/lucide-react/dist/esm/icons/plus.mjs
var __iconData$5 = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
__iconData$5.node;
var Plus = createLucideIcon(__iconData$5);
// node_modules/lucide-react/dist/esm/icons/settings-2.mjs
var __iconData$4 = {
	name: "settings-2",
	size: 24,
	node: [
		["path", {
			d: "M14 17H5",
			key: "gfn3mx"
		}],
		["path", {
			d: "M19 7h-9",
			key: "6i9tg"
		}],
		["circle", {
			cx: "17",
			cy: "17",
			r: "3",
			key: "18b49y"
		}],
		["circle", {
			cx: "7",
			cy: "7",
			r: "3",
			key: "dfmy0x"
		}]
	]
};
__iconData$4.node;
var Settings2 = createLucideIcon(__iconData$4);
// node_modules/lucide-react/dist/esm/icons/ungroup.mjs
var __iconData$3 = {
	name: "ungroup",
	size: 24,
	node: [["rect", {
		x: "11",
		y: "14",
		width: "10",
		height: "7",
		rx: "2",
		key: "nfm8rk"
	}], ["rect", {
		x: "3",
		y: "3",
		width: "10",
		height: "7",
		rx: "2",
		key: "1ljebb"
	}]]
};
__iconData$3.node;
var Ungroup = createLucideIcon(__iconData$3);
// node_modules/lucide-react/dist/esm/icons/wifi-off.mjs
var __iconData$2 = {
	name: "wifi-off",
	size: 24,
	node: [
		["path", {
			d: "M12 20h.01",
			key: "zekei9"
		}],
		["path", {
			d: "M8.5 16.429a5 5 0 0 1 7 0",
			key: "1bycff"
		}],
		["path", {
			d: "M5 12.859a10 10 0 0 1 5.17-2.69",
			key: "1dl1wf"
		}],
		["path", {
			d: "M19 12.859a10 10 0 0 0-2.007-1.523",
			key: "4k23kn"
		}],
		["path", {
			d: "M2 8.82a15 15 0 0 1 4.177-2.643",
			key: "1grhjp"
		}],
		["path", {
			d: "M22 8.82a15 15 0 0 0-11.288-3.764",
			key: "z3jwby"
		}],
		["path", {
			d: "m2 2 20 20",
			key: "1ooewy"
		}]
	]
};
__iconData$2.node;
var WifiOff = createLucideIcon(__iconData$2);
// node_modules/lucide-react/dist/esm/icons/wifi.mjs
var __iconData$1 = {
	name: "wifi",
	size: 24,
	node: [
		["path", {
			d: "M12 20h.01",
			key: "zekei9"
		}],
		["path", {
			d: "M2 8.82a15 15 0 0 1 20 0",
			key: "dnpr2z"
		}],
		["path", {
			d: "M5 12.859a10 10 0 0 1 14 0",
			key: "1x1e6c"
		}],
		["path", {
			d: "M8.5 16.429a5 5 0 0 1 7 0",
			key: "1bycff"
		}]
	]
};
__iconData$1.node;
var Wifi = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/x.mjs
var __iconData = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
__iconData.node;
var X = createLucideIcon(__iconData);
// node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var IsRestoringContext = import_react.createContext(false);
/**
* If you are using `PersistQueryClientProvider`, you can also use the `useIsRestoring` hook alongside it to
* check if a restore is currently in progress. `useQuery` and friends also check this internally to avoid
* race conditions between the restore and mounting queries.
* @returns `true` while a persisted client is being restored, `false` otherwise.
*/
var useIsRestoring = () => import_react.useContext(IsRestoringContext);
IsRestoringContext.Provider;
// node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Creates the value shared through the boundary's context, which tracks whether a reset was
* requested.
* @returns The `clearReset`, `isReset`, and `reset` functions of the boundary.
*/
function createValue() {
	let isReset = false;
	return {
		/**
		* Clears the reset state, so queries know not to try again until the boundary is reset again.
		*/
		clearReset: () => {
			isReset = false;
		},
		/**
		* Resets any query errors within the boundary, so queries know they can try again.
		*/
		reset: () => {
			isReset = true;
		},
		/**
		* Returns whether the boundary has been reset and not yet cleared.
		* @returns `true` if the boundary has been reset and not yet cleared.
		*/
		isReset: () => {
			return isReset;
		}
	};
}
var QueryErrorResetBoundaryContext = import_react.createContext(createValue());
/**
* This hook will reset any query errors within the closest `QueryErrorResetBoundary`. If there is no boundary
* defined it will reset them globally.
* @returns The boundary's {@link QueryErrorResetBoundaryValue}.
* @example
* ```tsx
* import { ErrorBoundary } from 'react-error-boundary'
* import { useQueryErrorResetBoundary } from '@tanstack/react-query'
*
* function App({ children }: { children: React.ReactNode }) {
*   const { reset } = useQueryErrorResetBoundary()
*
*   return (
*     <ErrorBoundary
*       onReset={reset}
*       fallbackRender={({ resetErrorBoundary }) => (
*         <div>
*           There was an error!
*           <button onClick={() => resetErrorBoundary()}>Try again</button>
*         </div>
*       )}
*     >
*       {children}
*     </ErrorBoundary>
*   )
* }
* ```
*/
var useQueryErrorResetBoundary = () => import_react.useContext(QueryErrorResetBoundaryContext);
// node_modules/@tanstack/query-core/build/modern/queryObserver.js
/**
* A `QueryObserver` watches a single query in the `QueryCache` and computes a
* `QueryObserverResult` from its state, recomputing and notifying subscribers
* whenever the underlying query (or the observer's options) changes. It is
* the primitive that framework adapters (e.g. `useQuery`) build their hooks
* on top of, but it can also be used directly to observe and switch between
* queries outside of any framework.
* @example
* ```ts
* const observer = new QueryObserver(queryClient, {
*   queryKey: ['posts'],
*   queryFn: fetchPosts,
* })
*
* const unsubscribe = observer.subscribe((result) => {
*   console.log(result.data)
* })
* ```
*/
var QueryObserver = class extends Subscribable {
	#client;
	#currentQuery = void 0;
	#currentQueryInitialState = void 0;
	#currentResult = void 0;
	#currentResultOptions;
	#selectError;
	#selectFn;
	#selectInput;
	#selectResult;
	#lastQueryWithDefinedData;
	#staleTimeoutId;
	#refetchIntervalId;
	#currentRefetchInterval;
	#trackedProps = /* @__PURE__ */ new Set();
	constructor(client, options) {
		super();
		this.options = options;
		this.#client = client;
		this.#selectError = null;
		this.bindMethods();
		this.setOptions(options);
	}
	/**
	* Binds the methods of the result (`refetch`) to the observer, so they keep working when destructured
	* from it. Subclasses override it to bind their own result methods as well.
	*/
	bindMethods() {
		this.refetch = this.refetch.bind(this);
	}
	onSubscribe() {
		if (this.listeners.size === 1) {
			this.#currentQuery.addObserver(this);
			if (shouldFetchOnMount(this.#currentQuery, this.options)) this.#executeFetch();
			else this.updateResult();
			this.#updateTimers();
		}
	}
	onUnsubscribe() {
		if (!this.hasListeners()) this.destroy();
	}
	/**
	* Returns whether the observed query is currently stale and configured
	* (via the `refetchOnReconnect` option) to refetch when the network
	* reconnects.
	* @returns `true` if the observer should refetch the query on reconnect.
	*/
	shouldFetchOnReconnect() {
		return shouldFetchOn(this.#currentQuery, this.options, this.options.refetchOnReconnect);
	}
	/**
	* Returns whether the observed query is currently stale and configured
	* (via the `refetchOnWindowFocus` option) to refetch when the window
	* regains focus.
	* @returns `true` if the observer should refetch the query on window focus.
	*/
	shouldFetchOnWindowFocus() {
		return shouldFetchOn(this.#currentQuery, this.options, this.options.refetchOnWindowFocus);
	}
	/**
	* Stops observing the current query: clears all listeners, cancels the
	* stale and refetch-interval timers, and removes this observer from the
	* query it was observing.
	*/
	destroy() {
		this.listeners = /* @__PURE__ */ new Set();
		this.#clearStaleTimeout();
		this.#clearRefetchInterval();
		this.#currentQuery.removeObserver(this);
	}
	/**
	* Updates the observer's options. This will re-resolve the query being
	* observed (switching to a different query if the `queryKey` changed),
	* trigger a fetch if the new options require one and the observer has
	* subscribers, recompute the current result, and reschedule the stale and
	* refetch-interval timers as needed.
	* @param options - The new observer options. They are defaulted with {@link
	* QueryClient#defaultQueryOptions} before being applied.
	* @throws {Error} If `enabled` is neither a boolean nor a function.
	* @example
	* ```ts
	* observer.setOptions({ queryKey: ['posts', 1], queryFn: () => fetchPost(1) })
	* // later: switch to a different query, reusing the same observer
	* observer.setOptions({ queryKey: ['posts', 2], queryFn: () => fetchPost(2) })
	* ```
	*/
	setOptions(options) {
		const prevOptions = this.options;
		const prevQuery = this.#currentQuery;
		this.options = this.#client.defaultQueryOptions(options);
		if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveQueryValue(this.options.enabled, this.#currentQuery) !== "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
		this.#updateQuery();
		this.#currentQuery.setOptions(this.options);
		if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) this.#client.getQueryCache().notify({
			type: "observerOptionsUpdated",
			query: this.#currentQuery,
			observer: this
		});
		const mounted = this.hasListeners();
		if (mounted && shouldFetchOptionally(this.#currentQuery, prevQuery, this.options, prevOptions)) this.#executeFetch();
		this.updateResult();
		if (mounted && (this.#currentQuery !== prevQuery || resolveQueryValue(this.options.enabled, this.#currentQuery) !== resolveQueryValue(prevOptions.enabled, this.#currentQuery) || resolveQueryValue(this.options.staleTime, this.#currentQuery) !== resolveQueryValue(prevOptions.staleTime, this.#currentQuery))) this.#updateStaleTimeout();
		const nextRefetchInterval = this.#computeRefetchInterval();
		if (mounted && (this.#currentQuery !== prevQuery || resolveQueryValue(this.options.enabled, this.#currentQuery) !== resolveQueryValue(prevOptions.enabled, this.#currentQuery) || nextRefetchInterval !== this.#currentRefetchInterval)) this.#updateRefetchInterval(nextRefetchInterval);
	}
	/**
	* Computes the result the observer would produce for the given (already-defaulted) options
	* right now, building the underlying `Query` if it doesn't exist yet, without waiting for a
	* subscription callback. Called by framework adapters on every render (e.g. `useQuery`) so the
	* returned value is available synchronously, ahead of `setOptions` triggering an actual fetch.
	* @param options - The defaulted observer options to compute the result for.
	* @returns The result for the given options.
	*/
	getOptimisticResult(options) {
		const query = this.#client.getQueryCache().build(this.#client, options);
		const result = this.createResult(query, options);
		if (!shallowEqualObjects(this.getCurrentResult(), result)) {
			this.#currentResult = result;
			this.#currentResultOptions = options;
		}
		return result;
	}
	/**
	* Returns the most recently computed `QueryObserverResult` for the
	* observed query. This is a point-in-time read; to be notified of updates
	* as they happen, subscribe to the observer instead (its inherited
	* `subscribe` method).
	* @returns The observer's latest result.
	* @example
	* ```ts
	* const result = observer.getCurrentResult()
	* console.log(result.status, result.data)
	* ```
	*/
	getCurrentResult() {
		return this.#currentResult;
	}
	/**
	* Wraps a `QueryObserverResult` in a `Proxy` that records which properties are read, via
	* {@link QueryObserver#trackProp} (and an optional `onPropTracked` callback). Used by framework
	* adapters when `notifyOnChangeProps` is not set, to implement its default "only re-render on
	* properties you actually read" behavior.
	* @param result - The result to wrap.
	* @param onPropTracked - Called with the name of each property that is read.
	* @returns A proxy of `result` that tracks property reads.
	*/
	trackResult(result, onPropTracked) {
		return new Proxy(result, { get: (target, key) => {
			this.trackProp(key);
			onPropTracked?.(key);
			return Reflect.get(target, key);
		} });
	}
	/**
	* Records that the given `QueryObserverResult` property was read, so a subsequent update only
	* notifies this observer if a tracked property actually changed. Normally called indirectly via
	* {@link QueryObserver#trackResult}'s proxy; exposed directly for adapters that track property
	* access themselves (e.g. through their own reactivity system) instead of via the proxy.
	* @param key - The name of the property that was read.
	*/
	trackProp(key) {
		this.#trackedProps.add(key);
	}
	/**
	* Returns the `Query` instance this observer is currently observing.
	* @returns The observed query.
	*/
	getCurrentQuery() {
		return this.#currentQuery;
	}
	/**
	* Refetches the observed query and returns a promise that resolves with
	* the resulting `QueryObserverResult`.
	* @param options - Set `cancelRefetch` to `false` to keep a running fetch instead of cancelling
	* it, and `throwOnError` to `true` to reject when the refetch fails.
	* @returns A promise that resolves with the result after the refetch.
	* @example
	* ```ts
	* const result = await observer.refetch({ cancelRefetch: false })
	* console.log(result.data)
	* ```
	*/
	refetch({ ...options } = {}) {
		return this.fetch({ ...options });
	}
	/**
	* Fetches a query defined by the given options without affecting this
	* observer's own tracked query or result, and returns a promise that
	* resolves with the `QueryObserverResult` for that fetch. This is useful
	* for prefetching data that another observer (e.g. a query about to be
	* navigated to) will need, ahead of time.
	* @param options - The observer options of the query to fetch.
	* @returns A promise that resolves with the result for the fetched query.
	* @example
	* ```ts
	* const result = await observer.fetchOptimistic({
	*   queryKey: ['posts', 2],
	*   queryFn: () => fetchPost(2),
	* })
	* console.log(result.data)
	* ```
	*/
	fetchOptimistic(options) {
		const defaultedOptions = this.#client.defaultQueryOptions(options);
		const query = this.#client.getQueryCache().build(this.#client, defaultedOptions);
		let unsubscribe = () => {};
		let resolveEarly;
		const cachePromise = new Promise((resolve) => {
			resolveEarly = resolve;
			unsubscribe = this.#client.getQueryCache().subscribe((event) => {
				if (event.type === "updated" && event.query.queryHash === query.queryHash && query.state.data !== void 0) {
					unsubscribe();
					resolve(this.createResult(query, defaultedOptions));
				}
			});
		});
		return Promise.race([query.fetch(defaultedOptions).then(() => {
			const result = this.createResult(query, defaultedOptions);
			resolveEarly?.(result);
			return result;
		}).finally(() => {
			unsubscribe();
		}), cachePromise]);
	}
	/**
	* Fetches the observed query and updates the result once the fetch settles. Used by `refetch` and,
	* in `InfiniteQueryObserver`, to fetch more pages.
	* @param fetchOptions - Options for this fetch. `cancelRefetch` defaults to `true`.
	* @returns A promise that resolves with the updated result.
	*/
	fetch(fetchOptions) {
		return this.#executeFetch({
			...fetchOptions,
			cancelRefetch: fetchOptions.cancelRefetch ?? true
		}).then(() => {
			this.updateResult();
			return this.#currentResult;
		});
	}
	#executeFetch(fetchOptions) {
		this.#updateQuery();
		let promise = this.#currentQuery.fetch(this.options, fetchOptions);
		if (!fetchOptions?.throwOnError) promise = promise.catch(noop);
		return promise;
	}
	#shouldScheduleTimer(timeout) {
		return !isServer() && resolveQueryValue(this.options.enabled, this.#currentQuery) !== false && isValidTimeout(timeout);
	}
	#updateStaleTimeout() {
		this.#clearStaleTimeout();
		const staleTime = resolveQueryValue(this.options.staleTime, this.#currentQuery);
		if (this.#currentResult.isStale || !this.#shouldScheduleTimer(staleTime)) return;
		const timeout = timeUntilStale(this.#currentResult.dataUpdatedAt, staleTime) + 1;
		this.#staleTimeoutId = timeoutManager.setTimeout(() => {
			if (!this.#currentResult.isStale) this.updateResult();
		}, timeout);
	}
	#computeRefetchInterval() {
		return resolveQueryValue(this.options.refetchInterval, this.#currentQuery) ?? false;
	}
	#updateRefetchInterval(nextInterval) {
		this.#clearRefetchInterval();
		this.#currentRefetchInterval = nextInterval;
		if (this.#currentRefetchInterval === 0 || !this.#shouldScheduleTimer(this.#currentRefetchInterval)) return;
		this.#refetchIntervalId = timeoutManager.setInterval(() => {
			if (this.options.refetchIntervalInBackground || focusManager.isFocused()) this.#executeFetch();
		}, this.#currentRefetchInterval);
	}
	#updateTimers() {
		this.#updateStaleTimeout();
		this.#updateRefetchInterval(this.#computeRefetchInterval());
	}
	#clearStaleTimeout() {
		if (this.#staleTimeoutId !== void 0) {
			timeoutManager.clearTimeout(this.#staleTimeoutId);
			this.#staleTimeoutId = void 0;
		}
	}
	#clearRefetchInterval() {
		if (this.#refetchIntervalId !== void 0) {
			timeoutManager.clearInterval(this.#refetchIntervalId);
			this.#refetchIntervalId = void 0;
		}
	}
	/**
	* Computes the result for a query and options from the query's state, applying `select`,
	* `placeholderData`, and the derived flags. Subclasses override it to add their own fields.
	* @param query - The query to compute the result for.
	* @param options - The observer options to compute the result with.
	* @returns The computed result.
	*/
	createResult(query, options) {
		const prevQuery = this.#currentQuery;
		const prevOptions = this.options;
		const prevResult = this.#currentResult;
		const prevResultOptions = this.#currentResultOptions;
		const queryInitialState = query !== prevQuery ? query.state : this.#currentQueryInitialState;
		const { state } = query;
		let newState = { ...state };
		let isPlaceholderData = false;
		let data;
		if (options._optimisticResults) {
			const mounted = this.hasListeners();
			const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
			const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
			if (fetchOnMount || fetchOptionally) newState = {
				...newState,
				...fetchState(state.data, query.options)
			};
			if (options._optimisticResults === "isRestoring") newState.fetchStatus = "idle";
		}
		let { error, errorUpdatedAt, status } = newState;
		data = newState.data;
		let skipSelect = false;
		if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
			let placeholderData;
			const isMemoizedPlaceholder = prevResult?.isPlaceholderData && options.placeholderData === prevResultOptions?.placeholderData;
			if (isMemoizedPlaceholder) {
				placeholderData = prevResult.data;
				skipSelect = true;
			} else placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(this.#lastQueryWithDefinedData?.state.data, this.#lastQueryWithDefinedData) : options.placeholderData;
			if (isMemoizedPlaceholder || placeholderData !== void 0) {
				status = "success";
				data = replaceData(options.select && !skipSelect ? this.#selectInput : prevResult?.data, placeholderData, options);
				isPlaceholderData = true;
			}
		}
		if (options.select && data !== void 0 && !skipSelect) {
			if (data === this.#selectInput && options.select === this.#selectFn) data = this.#selectResult;
			else try {
				this.#selectFn = options.select;
				this.#selectInput = data;
				data = options.select(data);
				data = replaceData(prevResult?.data, data, options);
				this.#selectResult = data;
				this.#selectError = null;
			} catch (selectError) {
				this.#selectError = selectError;
			}
		} else if (data === void 0) {
			this.#selectInput = void 0;
			this.#selectError = null;
		}
		if (this.#selectError) {
			error = this.#selectError;
			data = this.#selectResult;
			errorUpdatedAt = prevResult?.error === error ? prevResult.errorUpdatedAt : Date.now();
			status = "error";
			isPlaceholderData = false;
		}
		const isFetching = newState.fetchStatus === "fetching";
		const isPending = status === "pending";
		const isError = status === "error";
		const isLoading = isPending && isFetching;
		const hasData = data !== void 0;
		return {
			status,
			fetchStatus: newState.fetchStatus,
			isPending,
			isSuccess: status === "success",
			isError,
			isInitialLoading: isLoading,
			isLoading,
			data,
			dataUpdatedAt: newState.dataUpdatedAt,
			error,
			errorUpdatedAt,
			failureCount: newState.fetchFailureCount,
			failureReason: newState.fetchFailureReason,
			errorUpdateCount: newState.errorUpdateCount,
			isFetched: query.isFetched(),
			isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
			isFetching,
			isRefetching: isFetching && !isPending,
			isLoadingError: isError && !hasData,
			isPaused: newState.fetchStatus === "paused",
			isPlaceholderData,
			isRefetchError: isError && hasData,
			isStale: isStale(query, options),
			refetch: this.refetch,
			isEnabled: resolveQueryValue(options.enabled, query) !== false
		};
	}
	/**
	* Recomputes and stores the current result from the current query/options, notifying listeners
	* if it changed. Framework adapters call this right after subscribing to make sure no query
	* update was missed in the gap between creating the observer and subscribing to it.
	*/
	updateResult() {
		const prevResult = this.#currentResult;
		const nextResult = this.createResult(this.#currentQuery, this.options);
		this.#currentResultOptions = this.options;
		if (this.#currentQuery.state.data !== void 0) this.#lastQueryWithDefinedData = this.#currentQuery;
		if (shallowEqualObjects(nextResult, prevResult)) return;
		this.#currentResult = nextResult;
		const shouldNotifyListeners = () => {
			if (!prevResult) return true;
			const { notifyOnChangeProps } = this.options;
			const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
			if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !this.#trackedProps.size) return true;
			if (this.options.throwOnError && this.#currentResult.error !== prevResult.error) return true;
			for (const key of notifyOnChangePropsValue ?? this.#trackedProps) if (this.#currentResult[key] !== prevResult[key]) return true;
			return false;
		};
		const notifyListeners = shouldNotifyListeners();
		notifyManager.batch(() => {
			if (notifyListeners) this.listeners.forEach((listener) => {
				listener(this.#currentResult);
			});
			this.#client.getQueryCache().notify({
				query: this.#currentQuery,
				type: "observerResultsUpdated"
			});
		});
	}
	#updateQuery() {
		const query = this.#client.getQueryCache().build(this.#client, this.options);
		if (query === this.#currentQuery) return;
		const prevQuery = this.#currentQuery;
		this.#currentQuery = query;
		this.#currentQueryInitialState = query.state;
		if (this.hasListeners()) {
			prevQuery?.removeObserver(this);
			query.addObserver(this);
		}
	}
	/**
	* Updates the observer's result when the observed query changes, and reschedules its timers if it
	* has listeners.
	* @internal
	*/
	onQueryUpdate() {
		this.updateResult();
		if (this.hasListeners()) this.#updateTimers();
	}
};
/**
* Checks whether a query has no data yet and should do its initial load when an observer mounts.
* @param query - The query to check.
* @param options - The observer options.
* @returns `true` if the query is enabled, has no data, and isn't in an error state with
* `retryOnMount: false`.
*/
function shouldLoadOnMount(query, options) {
	return resolveQueryValue(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && resolveQueryValue(options.retryOnMount, query) === false);
}
/**
* Checks whether a query should fetch when an observer mounts: either for its initial load, or
* because it has data and `refetchOnMount` asks for a refetch.
* @param query - The query to check.
* @param options - The observer options.
* @returns `true` if the query should fetch on mount.
*/
function shouldFetchOnMount(query, options) {
	return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
/**
* Checks whether a query should fetch for a `refetchOnMount`, `refetchOnWindowFocus`, or
* `refetchOnReconnect` option.
* @param query - The query to check.
* @param options - The observer options.
* @param field - The value of the option to check.
* @returns `true` if the query is enabled, not static, and the option is `'always'`, or is not
* `false` and the query is stale.
*/
function shouldFetchOn(query, options, field) {
	if (resolveQueryValue(options.enabled, query) !== false && resolveQueryValue(options.staleTime, query) !== "static") {
		const value = resolveQueryValue(field, query);
		return value === "always" || value !== false && isStale(query, options);
	}
	return false;
}
/**
* Checks whether a query should fetch after the observer's options change.
* @param query - The query observed with the new options.
* @param prevQuery - The query observed with the previous options.
* @param options - The new observer options.
* @param prevOptions - The previous observer options.
* @returns `true` if the query changed or was disabled before, it isn't a suspense query in an
* error state, and it is stale.
*/
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
	return (query !== prevQuery || resolveQueryValue(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
/**
* Checks whether a query is stale for the given observer options.
* @param query - The query to check.
* @param options - The observer options, whose `enabled` and `staleTime` are used.
* @returns `true` if the query is enabled and its data is stale for `staleTime`.
*/
function isStale(query, options) {
	return resolveQueryValue(options.enabled, query) !== false && query.isStaleByTime(resolveQueryValue(options.staleTime, query));
}
// node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js
/**
* Turns off `retryOnMount` for a query that throws its errors (with `suspense` or `throwOnError`),
* unless the error boundary has been reset, so a remount doesn't retry the failed query before the
* user resets the boundary. Mutates the options.
* @param options - The defaulted query options to adjust.
* @param errorResetBoundary - The value of the nearest `QueryErrorResetBoundary`.
* @param query - The query, used to evaluate a `throwOnError` function against its error.
*/
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
	const throwOnError = query?.state.status === "error" && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
	if (options.suspense || throwOnError) {
		if (!errorResetBoundary.isReset()) options.retryOnMount = false;
	}
};
/**
* Clears the reset state of the error boundary after the component mounts, so later errors are
* thrown to the boundary again.
* @param errorResetBoundary - The value of the nearest `QueryErrorResetBoundary`.
*/
var useClearResetErrorBoundary = (errorResetBoundary) => {
	import_react.useEffect(() => {
		errorResetBoundary.clearReset();
	}, [errorResetBoundary]);
};
/**
* Checks whether the query error should be thrown to the nearest error boundary: the query errored
* and isn't fetching, the boundary hasn't been reset, and either `suspense` is enabled with no data
* or `throwOnError` says so.
* @param params - The observer `result`, the `errorResetBoundary`, the `throwOnError` option, the
* `query`, and the `suspense` option.
* @returns `true` if the error should be thrown.
*/
var getHasError = ({ result, errorResetBoundary, throwOnError, query, suspense }) => {
	return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
// node_modules/@tanstack/react-query/build/modern/suspense.js
/**
* Raises `staleTime` and a numeric `gcTime` to at least 1000ms when `suspense` is enabled, so a
* component that remounts after suspending doesn't refetch right away or find the query garbage
* collected. A `'static'` `staleTime` is kept as is. Mutates the options.
* @param defaultedOptions - The defaulted query options to adjust.
*/
var ensureSuspenseTimers = (defaultedOptions) => {
	if (defaultedOptions.suspense) {
		const MIN_SUSPENSE_TIME_MS = 1e3;
		const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
		const originalStaleTime = defaultedOptions.staleTime;
		defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
		if (typeof defaultedOptions.gcTime === "number") defaultedOptions.gcTime = Math.max(defaultedOptions.gcTime, MIN_SUSPENSE_TIME_MS);
	}
};
/**
* Checks whether a query should suspend: `suspense` is enabled and the result is still `pending`.
* @param defaultedOptions - The defaulted query options, if any.
* @param result - The current result of the observer.
* @returns `true` if the component should suspend.
*/
var shouldSuspend = (defaultedOptions, result) => defaultedOptions?.suspense && result.isPending;
/**
* Fetches the query for a suspending component, without affecting the observer's own result. If
* the fetch fails, the reset state of the error boundary is cleared, so the error is thrown to it.
* @param defaultedOptions - The defaulted query options to fetch with.
* @param observer - The observer of the query.
* @param errorResetBoundary - The value of the nearest `QueryErrorResetBoundary`.
* @returns A promise that resolves once the fetch settles. It never rejects.
*/
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
	errorResetBoundary.clearReset();
});
// node_modules/@tanstack/react-query/build/modern/useBaseQuery.js
/**
* Base implementation shared by `useQuery`, `useInfiniteQuery`, `useSuspenseQuery`, and
* `useSuspenseInfiniteQuery`.
* @param options - The options passed to the calling hook.
* @param Observer - The observer class from query-core (`QueryObserver` or
* `InfiniteQueryObserver`).
* @param queryClient - Use this to use a custom `QueryClient`. Otherwise, the one from the nearest
* context will be used.
* @returns The query result, tracking which properties are read unless `notifyOnChangeProps` is
* set.
* @throws {Error} If `options` is not an object (outside production), or the query error when it should be
* thrown to the nearest error boundary (see `throwOnError`). While suspending, it throws a promise instead.
*/
function useBaseQuery(options, Observer, queryClient) {
	const isRestoring = useIsRestoring();
	const errorResetBoundary = useQueryErrorResetBoundary();
	const client = useQueryClient(queryClient);
	const defaultedOptions = client.defaultQueryOptions(options);
	const query = client.getQueryCache().get(defaultedOptions.queryHash);
	const subscribed = options.subscribed !== false;
	defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : subscribed ? "optimistic" : void 0;
	ensureSuspenseTimers(defaultedOptions);
	ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
	useClearResetErrorBoundary(errorResetBoundary);
	const [observer] = import_react.useState(() => new Observer(client, defaultedOptions));
	const result = observer.getOptimisticResult(defaultedOptions);
	import_react.useEffect(() => {
		observer.setOptions(defaultedOptions);
	}, [defaultedOptions, observer]);
	const shouldSubscribe = !isRestoring && subscribed;
	import_react.useSyncExternalStore(import_react.useCallback((onStoreChange) => {
		const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
		observer.updateResult();
		return unsubscribe;
	}, [observer, shouldSubscribe]), () => observer.getCurrentResult(), () => observer.getCurrentResult());
	if (shouldSuspend(defaultedOptions, result)) throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
	if (getHasError({
		result,
		errorResetBoundary,
		throwOnError: defaultedOptions.throwOnError,
		query,
		suspense: defaultedOptions.suspense
	})) throw result.error;
	return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
// node_modules/@tanstack/react-query/build/modern/useQuery.js
function useQuery(options, queryClient) {
	return useBaseQuery(options, QueryObserver, queryClient);
}
// src/apps/host.tsx
var FilesApp = (0, import_react.lazy)(() => import("./Files-BrTflf6j.js").then((m) => ({ default: m.FilesApp })));
var EditorApp = (0, import_react.lazy)(() => import("./Editor-CMohpwzM.js").then((m) => ({ default: m.EditorApp })));
var TerminalApp = (0, import_react.lazy)(() => import("./Terminal-DFe79aSQ.js").then((m) => ({ default: m.TerminalApp })));
var NotesApp = (0, import_react.lazy)(() => import("./Notes-CV85sbZy.js").then((m) => ({ default: m.NotesApp })));
var TasksApp = (0, import_react.lazy)(() => import("./Tasks-BmLv2JbS.js").then((m) => ({ default: m.TasksApp })));
var CalendarApp = (0, import_react.lazy)(() => import("./Calendar-Dw5eYwbS.js").then((m) => ({ default: m.CalendarApp })));
var SettingsApp = (0, import_react.lazy)(() => import("./Settings-Cw41dx3H.js").then((m) => ({ default: m.SettingsApp })));
var AiApp = (0, import_react.lazy)(() => import("./Ai-DlTKrgep.js").then((m) => ({ default: m.AiApp })));
var util = (key) => (0, import_react.lazy)(() => import("./Utilities-DSLKw9IC.js").then((m) => ({ default: m[key] })));
var CalculatorApp = util("CalculatorApp");
var ClockApp = util("ClockApp");
var ClipboardApp = util("ClipboardApp");
var HelpApp = util("HelpApp");
var PhotosApp = util("PhotosApp");
var ViewerApp = util("ViewerApp");
var ArchiveApp = util("ArchiveApp");
var MediaApp = util("MediaApp");
var BrowserApp = util("BrowserApp");
var SearchApp = util("SearchApp");
var MonitorApp = util("MonitorApp");
var ActivityApp = util("ActivityApp");
var WorkspacesApp = util("WorkspacesApp");
var AppsLibrary = util("AppsLibrary");
var DeveloperApp = util("DeveloperApp");
var AppErrorBoundary = class extends import_react.Component {
	state = {
		error: null,
		attempt: 0
	};
	static getDerivedStateFromError(err) {
		return { error: err instanceof Error ? err.message : "This app crashed." };
	}
	componentDidCatch(err) {
		console.error(`[trosmos] app ${this.props.appId} crashed`, err instanceof Error ? err.name : "unknown");
	}
	render() {
		if (!this.state.error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-0 flex-1 overflow-hidden bg-scrim",
			children: this.props.children
		}, this.state.attempt);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid h-full place-items-center p-6 text-center",
			role: "alert",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-sm space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-lg",
						children: [APP_BY_ID[this.props.appId]?.name ?? "App", " stopped working"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Your other windows and data are unaffected. Reloading the app usually fixes a stale build."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "cursor-pointer rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white",
						onClick: () => this.setState((s) => ({
							error: null,
							attempt: s.attempt + 1
						})),
						children: "Reload app"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-faint",
						children: this.state.error
					})
				]
			})
		});
	}
};
function LoadingApp({ appId }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center p-6 text-center",
		"aria-busy": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Opening ",
					APP_BY_ID[appId]?.name ?? "app",
					"…"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto h-1 w-28 overflow-hidden rounded-full bg-surface-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-1/2 animate-pulse rounded-full bg-[var(--accent)]" })
			})]
		})
	});
}
function AppHost({ appId, windowId, payload }) {
	const inner = (() => {
		switch (appId) {
			case "files": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilesApp, { payload });
			case "editor": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorApp, { payload });
			case "terminal": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TerminalApp, {});
			case "notes": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotesApp, { payload });
			case "tasks": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TasksApp, { payload });
			case "calendar": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarApp, { payload });
			case "settings": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsApp, {});
			case "ai": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiApp, {});
			case "calculator": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalculatorApp, {});
			case "clock": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClockApp, {});
			case "clipboard": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardApp, {});
			case "help": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpApp, {});
			case "photos": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotosApp, { payload });
			case "viewer": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewerApp, { payload });
			case "archive": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveApp, { payload });
			case "media": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaApp, { payload });
			case "browser": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserApp, {});
			case "search": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchApp, {});
			case "monitor": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonitorApp, {});
			case "activity": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityApp, {});
			case "workspaces": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacesApp, {});
			case "apps": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppsLibrary, {});
			case "developer": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeveloperApp, {});
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid h-full place-items-center text-sm text-muted",
				children: ["Unknown application ", APP_BY_ID[appId]?.name || appId]
			});
		}
	})();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppErrorBoundary, {
		appId,
		windowId,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingApp, { appId }),
			children: inner
		})
	}, `${appId}:${windowId}`);
}
// src/os/Window.tsx
var NO_MATES = [];
function WindowFrame({ win }) {
	const reduce = useOs((s) => s.settings.reduceMotion);
	const focused = useOs((s) => s.focusedId === win.id);
	const snapOn = useOs((s) => s.settings.snapWindows);
	const windows = useOs((s) => s.windows);
	const groupMates = win.groupId ? windows.filter((w) => w.groupId === win.groupId && !w.minimized) : NO_MATES;
	const focusedId = useOs((s) => s.focusedId);
	const def = APP_BY_ID[win.appId];
	const minW = def?.minSize.w ?? 280;
	const minH = def?.minSize.h ?? 200;
	const drag = (0, import_react.useRef)(null);
	const resize = (0, import_react.useRef)(null);
	const onDrag = (0, import_react.useCallback)((e) => {
		if (e.button !== 0) return;
		if (e.target.closest("button, input, textarea, a, [data-no-drag]")) return;
		useOs.getState().focus(win.id);
		if (win.snapped) useOs.getState().restoreFromSnap(win.id);
		e.currentTarget.setPointerCapture(e.pointerId);
		drag.current = {
			dx: e.clientX - win.x,
			dy: e.clientY - win.y,
			sx: win.x,
			sy: win.y
		};
	}, [
		win.id,
		win.x,
		win.y,
		win.snapped
	]);
	const onResizeStart = (0, import_react.useCallback)((e) => {
		e.stopPropagation();
		const edge = e.currentTarget.dataset.edge ?? "";
		useOs.getState().focus(win.id);
		resize.current = {
			edge,
			sx: e.clientX,
			sy: e.clientY,
			bx: win.x,
			by: win.y,
			bw: win.w,
			bh: win.h
		};
	}, [
		win.id,
		win.x,
		win.y,
		win.w,
		win.h
	]);
	(0, import_react.useEffect)(() => {
		const move = (e) => {
			if (drag.current) {
				const x = e.clientX - drag.current.dx;
				const y = Math.max(36, e.clientY - drag.current.dy);
				useOs.getState().move(win.id, x, y);
				if (snapOn) useOs.getState().setSnap(snapFromPoint(e.clientX, e.clientY));
			} else if (resize.current) {
				const r = resize.current;
				let x = r.bx;
				let y = r.by;
				let w = r.bw;
				let h = r.bh;
				const dx = e.clientX - r.sx;
				const dy = e.clientY - r.sy;
				if (r.edge.includes("e")) w = Math.max(minW, r.bw + dx);
				if (r.edge.includes("s")) h = Math.max(minH, r.bh + dy);
				if (r.edge.includes("w")) {
					w = Math.max(minW, r.bw - dx);
					x = r.bx + r.bw - w;
				}
				if (r.edge.includes("n")) {
					h = Math.max(minH, r.bh - dy);
					y = r.by + r.bh - h;
				}
				useOs.getState().resize(win.id, x, y, w, h);
			}
		};
		const up = (e) => {
			if (drag.current) {
				const snap = snapOn ? snapFromPoint(e.clientX, e.clientY) : null;
				if (snap) useOs.getState().applySnap(win.id, snap);
				else useOs.getState().setSnap(null);
			}
			drag.current = null;
			resize.current = null;
		};
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", up);
		return () => {
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", up);
		};
	}, [
		win.id,
		minW,
		minH,
		snapOn
	]);
	if (win.minimized) return null;
	if (win.groupId && groupMates.length > 1 && focusedId && groupMates.some((g) => g.id === focusedId) && focusedId !== win.id) return null;
	const style = win.maximized ? {
		left: 0,
		top: 36,
		width: "100%",
		height: "calc(100% - 108px)"
	} : {
		left: win.x,
		top: win.y,
		width: win.w,
		height: win.h
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		role: "dialog",
		"aria-label": win.title,
		"aria-modal": "false",
		className: `os-window glass-strong absolute flex flex-col overflow-hidden ${reduce ? "" : "os-window-enter"} ${focused ? "ring-1 ring-line-strong" : "opacity-95"}`,
		style: {
			...style,
			zIndex: win.z
		},
		onPointerDown: () => useOs.getState().focus(win.id),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex h-11 shrink-0 cursor-grab items-center justify-between border-b border-line px-3 active:cursor-grabbing",
				onPointerDown: onDrag,
				onDoubleClick: () => useOs.getState().toggleMax(win.id),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						"data-no-drag": true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "traffic traffic-close",
								"aria-label": "Close",
								onClick: () => useOs.getState().close(win.id)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "traffic traffic-min",
								"aria-label": "Minimize",
								onClick: () => useOs.getState().minimize(win.id)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "traffic traffic-max",
								"aria-label": "Maximize",
								onClick: () => useOs.getState().toggleMax(win.id)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
							id: win.appId,
							icon: def?.icon,
							size: 12
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate text-sm font-medium",
							children: win.title
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-14" })
				]
			}),
			groupMates.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1 overflow-x-auto border-b border-line px-2 py-1",
				"data-no-drag": true,
				children: [groupMates.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `rounded-lg px-2 py-0.5 text-[11px] ${g.id === win.id ? "bg-surface-2" : "text-muted hover:bg-surface-1"}`,
					onClick: () => useOs.getState().focus(g.id),
					children: g.title
				}, g.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ml-auto text-[11px] text-muted",
					onClick: () => useOs.getState().ungroup(win.id),
					children: "Ungroup"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-0 flex-1 overflow-hidden bg-scrim",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppHost, {
					appId: win.appId,
					windowId: win.id,
					payload: win.payload
				})
			}),
			!win.maximized && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-edge": "n",
					className: "absolute top-0 right-0 left-0 h-1 cursor-n-resize",
					onPointerDown: onResizeStart
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-edge": "s",
					className: "absolute right-0 bottom-0 left-0 h-1.5 cursor-s-resize",
					onPointerDown: onResizeStart
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-edge": "w",
					className: "absolute top-0 bottom-0 left-0 w-1.5 cursor-w-resize",
					onPointerDown: onResizeStart
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-edge": "e",
					className: "absolute top-0 right-0 bottom-0 w-1.5 cursor-e-resize",
					onPointerDown: onResizeStart
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-edge": "se",
					className: "absolute right-0 bottom-0 size-3 cursor-se-resize",
					onPointerDown: onResizeStart
				})
			] })
		]
	});
}
// src/os/MenuBar.tsx
function MenuBar({ now, unread, onStart, onNotifications, onPalette, onMission }) {
	const windows = useOs((s) => s.windows);
	const focusedId = useOs((s) => s.focusedId);
	const startOpen = useOs((s) => s.startOpen);
	const online = useOs((s) => s.online);
	const syncPending = useOs((s) => s.syncPending);
	const settings = useOs((s) => s.settings);
	const focused = windows.find((w) => w.id === focusedId) ?? null;
	const app = focused ? APP_BY_ID[focused.appId] : null;
	const [openMenu, setOpenMenu] = (0, import_react.useState)(null);
	const barRef = (0, import_react.useRef)(null);
	const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
	(0, import_react.useEffect)(() => {
		if (!openMenu) return;
		const onDown = (e) => {
			if (barRef.current?.contains(e.target)) return;
			setOpenMenu(null);
		};
		const onKey = (e) => {
			if (e.key === "Escape") setOpenMenu(null);
		};
		window.addEventListener("pointerdown", onDown);
		window.addEventListener("keydown", onKey);
		return () => {
			window.removeEventListener("pointerdown", onDown);
			window.removeEventListener("keydown", onKey);
		};
	}, [openMenu]);
	const s = () => useOs.getState();
	const menus = [
		{
			id: "File",
			items: [
				{
					label: app ? `New ${app.name} window` : "Open Files",
					shortcut: formatShortcut("Mod+Shift+E", isMac),
					action: () => s().openApp(app?.id ?? "files", void 0, true)
				},
				{
					label: "Open Terminal",
					shortcut: formatShortcut("Mod+`", isMac),
					action: () => s().openApp("terminal")
				},
				{
					divider: true,
					label: ""
				},
				{
					label: "Close window",
					shortcut: formatShortcut("Mod+W", isMac),
					action: () => s().closeFocused(),
					danger: true
				}
			]
		},
		{
			id: "Edit",
			items: [{
				label: "Search everythingâ€¦",
				shortcut: formatShortcut("Mod+K", isMac),
				action: onPalette
			}, {
				label: focused ? `Copy path` : "Copy workspace",
				action: async () => {
					await navigator.clipboard?.writeText(focused?.payload?.path ?? s().cwd);
				}
			}]
		},
		{
			id: "View",
			items: [
				{
					label: "Mission Control",
					shortcut: formatShortcut("Mod+Up", isMac),
					action: onMission
				},
				{
					label: "Snap left",
					shortcut: formatShortcut("Mod+Left", isMac),
					action: () => s().tile("left")
				},
				{
					label: "Snap right",
					shortcut: formatShortcut("Mod+Right", isMac),
					action: () => s().tile("right")
				},
				{
					label: "Tile all windows",
					shortcut: formatShortcut("Mod+Alt+T", isMac),
					action: () => s().tile("quad")
				},
				{
					divider: true,
					label: ""
				},
				{
					label: settings.showWidgets ? "Hide desktop widgets" : "Show desktop widgets",
					action: () => {
						patchSettings({ showWidgets: !s().settings.showWidgets });
					}
				},
				{
					label: "Appearanceâ€¦",
					action: () => s().openApp("settings")
				}
			]
		},
		{
			id: "Window",
			items: [
				{
					label: "Minimize",
					shortcut: formatShortcut("Mod+M", isMac),
					action: () => focused && s().minimize(focused.id)
				},
				{
					label: "Zoom",
					action: () => focused && s().toggleMax(focused.id)
				},
				{
					label: "Cycle windows",
					shortcut: formatShortcut("Mod+Tab", isMac),
					action: () => s().cycle()
				},
				{
					divider: true,
					label: ""
				},
				{
					label: "Close all windows",
					action: () => s().closeAll(),
					danger: true
				}
			]
		},
		{
			id: "Help",
			items: [{
				label: "Help & shortcuts",
				action: () => s().openApp("help")
			}, {
				label: "What's new in 6.0",
				action: () => s().openApp("help", { noteId: "whats-new" })
			}]
		}
	];
	const time = formatClock(now, settings.clockFormat);
	const date = now.toLocaleDateString([], {
		weekday: "short",
		day: "numeric",
		month: "short"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		ref: barRef,
		className: "glass-strong relative z-50 flex h-9 shrink-0 items-center justify-between border-x-0 border-t-0 px-2 text-xs",
		role: "menubar",
		"aria-label": "System menu bar",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-center gap-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-expanded": startOpen,
					"aria-haspopup": "dialog",
					onClick: onStart,
					className: "flex items-center gap-1.5 rounded-lg px-1.5 py-1 font-display text-[13px] font-semibold hover:bg-surface-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrosmosMark, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: "Trosmos"
					})]
				}),
				app ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "hidden min-w-0 items-center gap-1.5 rounded-lg px-1.5 py-1 text-muted md:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
						id: focused.appId,
						icon: app.icon,
						size: 10
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "max-w-36 truncate",
						children: app.name
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden px-1.5 text-faint sm:inline",
					children: "Desktop"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center md:flex",
					"aria-label": "Application menus",
					children: menus.map((menu) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-haspopup": "menu",
							"aria-expanded": openMenu === menu.id,
							onClick: () => setOpenMenu(openMenu === menu.id ? null : menu.id),
							onPointerEnter: () => openMenu && setOpenMenu(menu.id),
							className: `rounded-md px-2 py-1 hover:bg-surface-2 ${openMenu === menu.id ? "bg-surface-2" : "text-muted"}`,
							children: menu.id
						}), openMenu === menu.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							role: "menu",
							className: "glass-strong animate-rise absolute left-0 top-7 z-[95] min-w-56 rounded-xl py-1 text-[13px] shadow-xl",
							children: menu.items.map((item, i) => item.divider ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								role: "separator",
								className: "my-1 h-px bg-[var(--border)]"
							}, `d${i}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								role: "none",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									role: "menuitem",
									type: "button",
									className: `flex w-full items-center justify-between gap-6 px-3 py-1.5 text-left hover:bg-surface-2 ${item.danger ? "text-danger" : ""}`,
									onClick: () => {
										setOpenMenu(null);
										item.action?.();
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), item.shortcut ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
										className: "text-[10px] text-faint",
										children: item.shortcut
									}) : null]
								})
							}, item.label))
						}) : null]
					}, menu.id))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex shrink-0 items-center gap-0.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mr-1 hidden items-center gap-1 text-faint xl:flex",
					title: online ? "Connected" : "Offline â€” changes queue locally",
					children: [online ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, {
						size: 12,
						"aria-label": "Online"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
						size: 12,
						className: "text-warning",
						"aria-label": "Offline"
					}), !online && syncPending > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-warning",
						children: [syncPending, " queued"]
					}) : unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted",
						children: [unread, " new"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Synced" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "Search and commands",
					onClick: onPalette,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 14 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: `Notifications${unread ? `, ${unread} unread` : ""}`,
					onClick: onNotifications,
					badge: unread,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 14 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "Mission Control",
					onClick: onMission,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { size: 14 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-1 hidden items-center gap-1.5 rounded-lg px-1.5 py-0.5 tabular-nums sm:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-faint",
						children: date
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: time })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ml-0.5 hidden scale-90 sm:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
				})
			]
		})]
	});
}
function IconButton({ label, onClick, badge, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-label": label,
		title: label,
		onClick,
		className: "relative grid size-7 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg",
		children: [children, badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute -right-0.5 -top-0.5 grid min-w-3.5 place-items-center rounded-full bg-[var(--danger-base)] px-1 text-[9px] font-semibold leading-3.5 text-white",
			children: badge > 9 ? "9+" : badge
		}) : null]
	});
}
// src/os/Dock.tsx
/**
* The dock. Shows pinned apps plus any running app, with running indicators and
* a real context menu (open / new window / pin / close). Position follows the
* `dockPosition` setting: a floating bar at the bottom or a rail on the left.
*/
function Dock() {
	const windows = useOs((s) => s.windows);
	const dockApps = useOs((s) => s.dockApps);
	const settings = useOs((s) => s.settings);
	const startOpen = useOs((s) => s.startOpen);
	const position = settings.dockPosition;
	const running = Array.from(new Set(windows.map((w) => w.appId)));
	const ids = Array.from(/* @__PURE__ */ new Set([...dockApps, ...running])).filter((id) => APP_BY_ID[id]);
	const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
	const openContext = (appId, x, y) => {
		const s = useOs.getState();
		const pinned = s.dockApps.includes(appId);
		s.setContext({
			x,
			y,
			items: [
				{
					label: "Open",
					action: "open"
				},
				{
					label: "New window",
					action: "new"
				},
				{
					label: "Show all windows",
					action: "show"
				},
				{
					label: pinned ? "Remove from dock" : "Keep in dock",
					action: "pin"
				},
				{
					label: "Close all windows",
					action: "close",
					danger: true
				}
			],
			onAction: (action) => {
				const live = useOs.getState();
				if (action === "open") live.openApp(appId);
				if (action === "new") live.openApp(appId, void 0, true);
				if (action === "show") {
					const wins = live.windows.filter((w) => w.appId === appId);
					if (wins.length) live.focus(wins[wins.length - 1].id);
					else live.openApp(appId);
				}
				if (action === "pin") live.setDock(pinned ? live.dockApps.filter((id) => id !== appId) : [...live.dockApps, appId]);
				if (action === "close") live.windows.filter((w) => w.appId === appId).forEach((w) => live.close(w.id));
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-label": "Dock",
		className: `glass-strong absolute z-[60] hidden items-end gap-1 rounded-2xl px-2 py-1.5 shadow-xl md:flex ${position === "left" ? "left-2 top-1/2 -translate-y-1/2 flex-col" : "bottom-2.5 left-1/2 -translate-x-1/2"} ${settings.compactDock ? "scale-90" : ""}`,
		style: { transformOrigin: position === "left" ? "left center" : "bottom center" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Open app launcher",
				"aria-expanded": startOpen,
				className: "dock-icon grid size-11 place-items-center rounded-xl bg-surface-2 hover:bg-surface-3",
				onClick: (e) => {
					e.stopPropagation();
					useOs.getState().setStart(!startOpen);
				},
				title: `Launcher (${formatShortcut("Mod+Space", isMac)})`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrosmosMark, { size: 19 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mx-0.5 h-8 w-px self-center bg-[var(--border)]",
				"aria-hidden": true
			}),
			ids.map((id) => {
				const def = APP_BY_ID[id];
				const open = windows.some((w) => w.appId === id && !w.minimized);
				const min = windows.some((w) => w.appId === id && w.minimized);
				const count = windows.filter((w) => w.appId === id).length;
				const pinned = dockApps.includes(id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-label": `${def.name}${open ? " (running)" : ""}`,
					title: `${def.name}${count > 1 ? ` · ${count} windows` : ""}`,
					className: `dock-icon relative grid size-11 place-items-center rounded-xl hover:bg-surface-2 ${settings.dockMagnify ? "dock-magnify" : ""} ${open ? "" : "opacity-85"}`,
					onClick: () => useOs.getState().openApp(id),
					onContextMenu: (e) => {
						e.preventDefault();
						openContext(id, e.clientX, e.clientY);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
							id,
							icon: def.icon,
							size: 18
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: `absolute -bottom-1.5 h-1 w-1 rounded-full ${open ? "bg-fg" : min ? "bg-fg/40" : pinned ? "bg-transparent" : "bg-transparent"}`
						}),
						count > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -right-0.5 -top-0.5 rounded-full bg-[var(--accent)] px-1 text-[9px] font-semibold leading-3 text-[var(--accent-fg)]",
							children: count
						}) : null
					]
				}, id);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mx-0.5 h-8 w-px self-center bg-[var(--border)]",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Empty Trash",
				title: "Trash — opens Files",
				className: "dock-icon grid size-11 place-items-center rounded-xl text-muted opacity-80 hover:bg-surface-2 hover:opacity-100",
				onClick: () => useOs.getState().openApp("files", { path: "/Trash" }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashGlyph, {})
			})
		]
	});
}
function TrashGlyph() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M10 11v6M14 11v6",
			strokeLinecap: "round"
		})]
	});
}
// src/os/StartMenu.tsx
var CATEGORIES = [
	"All",
	"Productivity",
	"Developer",
	"System",
	"Utilities",
	"Media",
	"Internet"
];
function StartMenu() {
	const startOpen = useOs((s) => s.startOpen);
	const user = useCurrentUser();
	const [q, setQ] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("All");
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!startOpen) return;
		setQ("");
		const id = window.setTimeout(() => inputRef.current?.focus(), 30);
		return () => window.clearTimeout(id);
	}, [startOpen]);
	const apps = (0, import_react.useMemo)(() => {
		const base = q.trim() ? searchApps(q) : APP_CATALOG;
		return cat === "All" ? base : base.filter((a) => a.category === cat);
	}, [q, cat]);
	if (!startOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-x-0 bottom-0 top-9 z-[70] flex items-end justify-center bg-[var(--scrim)] px-3 pb-3 backdrop-blur-sm sm:pb-20",
		onClick: () => useOs.getState().setStart(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-label": "Application launcher",
			role: "dialog",
			"aria-modal": "false",
			className: "glass-strong animate-rise flex max-h-[min(78vh,620px)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 border-b border-line px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							size: 15,
							className: "text-faint"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							value: q,
							onChange: (e) => setQ(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Escape") useOs.getState().setStart(false);
								if (e.key === "Enter" && apps[0]) {
									useOs.getState().openApp(apps[0].id);
									useOs.getState().setStart(false);
								}
							},
							placeholder: "Search apps…",
							"aria-label": "Search applications",
							className: "min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-faint"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
							className: "hidden rounded border border-line px-1.5 py-0.5 text-[10px] text-faint sm:block",
							children: "Esc"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1 border-b border-line px-3 py-2",
					children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setCat(c),
						className: `rounded-full px-2.5 py-1 text-[11px] transition-colors ${cat === c ? "bg-[var(--accent)] text-[var(--accent-fg)]" : "bg-surface-1 text-muted hover:bg-surface-2"}`,
						children: c
					}, c))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 flex-1 overflow-auto p-3",
					children: apps.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-1.5 sm:grid-cols-3",
						children: apps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => useOs.getState().openApp(a.id),
							className: "group flex items-center gap-2.5 rounded-2xl p-2 text-left transition-colors hover:bg-surface-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
								id: a.id,
								icon: a.icon,
								size: 17
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm",
									children: a.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-[11px] text-faint",
									children: a.category
								})]
							})]
						}, a.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "p-6 text-center text-sm text-muted",
						children: [
							"Nothing matches “",
							q,
							"”. Try the command palette with ",
							"",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "rounded border border-line px-1",
								children: "Ctrl"
							}),
							" + ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "rounded border border-line px-1",
								children: "K"
							}),
							"."
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "flex items-center justify-between gap-2 border-t border-line bg-surface-1 px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrosmosMark, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-xs",
								children: user?.displayName || "Trosmos operator"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-[10px] text-faint",
								children: user?.primaryEmail || "Local session"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterBtn, {
								label: "Ask Trosmos AI",
								onClick: () => useOs.getState().openApp("ai"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 13 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterBtn, {
								label: "Settings",
								onClick: () => useOs.getState().openApp("settings"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { size: 13 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterBtn, {
								label: "Keyboard shortcuts",
								onClick: () => useOs.getState().openApp("help"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, { size: 13 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterBtn, {
								label: "Lock session",
								onClick: () => useOs.getState().setLocked(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { size: 13 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterBtn, {
								label: "Sign out",
								onClick: () => {
									signOut("/");
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 13 })
							})
						]
					})]
				})
			]
		})
	});
}
function FooterBtn({ label, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		title: label,
		"aria-label": label,
		onClick,
		className: "grid size-8 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg",
		children
	});
}
// src/os/Widgets.tsx
var STORAGE_KEY = "trosmos.widgets.v2";
var DEFAULTS = {
	clock: true,
	agenda: true,
	tasks: true,
	note: false,
	system: false
};
function readState() {
	if (typeof window === "undefined") return DEFAULTS;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		return raw ? {
			...DEFAULTS,
			...JSON.parse(raw)
		} : DEFAULTS;
	} catch {
		return DEFAULTS;
	}
}
function writeState(state) {
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	} catch {}
}
function WidgetLayer({ now }) {
	const settings = useOs((s) => s.settings);
	const [open, setOpen] = (0, import_react.useState)(DEFAULTS);
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setOpen(readState());
		setMounted(true);
	}, []);
	const toggle = (0, import_react.useCallback)((id) => {
		setOpen((prev) => {
			const next = {
				...prev,
				[id]: !prev[id]
			};
			writeState(next);
			return next;
		});
	}, []);
	if (!settings.showWidgets || !mounted) return null;
	const visible = [
		{
			id: "clock",
			on: settings.widgetClock
		},
		{
			id: "agenda",
			on: settings.widgetAgenda
		},
		{
			id: "tasks",
			on: settings.widgetTasks
		},
		{
			id: "note",
			on: settings.widgetNotes
		},
		{
			id: "system",
			on: settings.widgetSystem
		}
	].filter((w) => w.on);
	if (!visible.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		"aria-label": "Desktop widgets",
		className: "pointer-events-none absolute bottom-24 right-3 top-12 z-[4] hidden w-[286px] flex-col gap-2 overflow-y-auto pb-2 lg:flex",
		children: visible.map(({ id }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WidgetCard, {
			id,
			collapsed: !open[id],
			onToggle: () => toggle(id),
			children: [
				id === "clock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClockWidget, { now }) : null,
				id === "agenda" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgendaWidget, { now }) : null,
				id === "tasks" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TasksWidget, {}) : null,
				id === "note" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteWidget, {}) : null,
				id === "system" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SystemWidget, {}) : null
			]
		}, id))
	});
}
var TITLES = {
	clock: "Clock",
	agenda: "Today",
	tasks: "Tasks",
	note: "Quick note",
	system: "System"
};
function WidgetCard({ id, collapsed, onToggle, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "pointer-events-auto shrink-0 overflow-hidden rounded-2xl border border-line bg-[var(--glass-bg)] shadow-lg backdrop-blur-xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center gap-1 px-3 py-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "flex-1 text-[10px] font-medium uppercase tracking-[0.16em] text-faint",
				children: TITLES[id]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": collapsed ? `Expand ${TITLES[id]}` : `Collapse ${TITLES[id]}`,
				"aria-expanded": !collapsed,
				onClick: onToggle,
				className: "rounded p-0.5 text-faint hover:bg-surface-2 hover:text-fg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					size: 13,
					className: collapsed ? "-rotate-90 transition-transform" : "transition-transform"
				})
			})]
		}), collapsed ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-3 pb-3",
			children
		})]
	});
}
function ClockWidget({ now }) {
	const clockFormat = useOs((s) => s.settings.clockFormat);
	const time = formatClock(now, clockFormat);
	const date = formatLongDate(now);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "font-display text-3xl font-semibold leading-none tabular-nums",
		children: time
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-1 text-xs text-muted",
		children: date
	})] });
}
function AgendaWidget({ now }) {
	const [events, setEvents] = (0, import_react.useState)(null);
	const bucket = Math.floor(now.getTime() / 36e5);
	(0, import_react.useEffect)(() => {
		let alive = true;
		const dayStart = /* @__PURE__ */ new Date();
		dayStart.setHours(0, 0, 0, 0);
		const dayEnd = new Date(dayStart.getTime() + 1728e5);
		listEventsExpandedFn({ data: {
			from: dayStart.toISOString(),
			to: dayEnd.toISOString()
		} }).then((rows) => alive && setEvents(decode(rows, []))).catch(() => alive && setEvents([]));
		return () => {
			alive = false;
		};
	}, [bucket]);
	if (events === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-faint",
		children: "Loading agenda…"
	});
	const upcoming = events.filter((e) => new Date(e.ends_at || e.starts_at).getTime() >= now.getTime()).slice(0, 3);
	if (!upcoming.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm",
		children: "Nothing left today."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "mt-1.5 text-xs text-accent-text hover:underline",
		onClick: () => useOs.getState().openApp("calendar"),
		children: "Open calendar"
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-1.5",
		children: upcoming.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "flex w-full gap-2 rounded-lg px-1 py-0.5 text-left text-xs hover:bg-surface-1",
			onClick: () => useOs.getState().openApp("calendar", { eventId: e.id }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-11 shrink-0 tabular-nums text-muted",
				children: new Date(e.starts_at).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-0 flex-1 truncate",
				children: e.title
			})]
		}) }, e.id))
	});
}
function TasksWidget() {
	const workspaceId = useOs((s) => s.workspaceId);
	const [todos, setTodos] = (0, import_react.useState)(null);
	const load = (0, import_react.useCallback)(() => {
		listTodosFn({ data: { workspaceId } }).then((rows) => setTodos(decode(rows, []))).catch(() => setTodos([]));
	}, [workspaceId]);
	(0, import_react.useEffect)(load, [load]);
	if (todos === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-faint",
		children: "Loading tasks…"
	});
	const open = todos.filter((t) => t.status !== "done").slice(0, 4);
	if (!open.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "text-xs text-accent-text hover:underline",
		onClick: () => useOs.getState().openApp("tasks"),
		children: "No open tasks — add one"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-1",
		children: open.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-start gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": `Complete ${t.title}`,
				className: "mt-0.5 grid size-4 shrink-0 place-items-center rounded border border-line-strong text-transparent transition-colors hover:border-[var(--success)] hover:text-success",
				onClick: async () => {
					await updateTodoFn({ data: {
						id: t.id,
						status: "done"
					} });
					load();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 10 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "min-w-0 flex-1 text-left text-xs leading-snug hover:text-accent-text",
				onClick: () => useOs.getState().openApp("tasks", { taskId: t.id }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block truncate",
					children: t.title
				}), t.due_at ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] text-faint",
					children: new Date(t.due_at).toLocaleDateString()
				}) : null]
			})]
		}, t.id))
	});
}
function NoteWidget() {
	const workspaceId = useOs((s) => s.workspaceId);
	const [text, setText] = (0, import_react.useState)("");
	const [saved, setSaved] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: async (e) => {
			e.preventDefault();
			if (!text.trim()) return;
			await createNoteFn({ data: {
				title: text.trim().split("\n")[0].slice(0, 60),
				content: text,
				workspaceId
			} });
			setText("");
			setSaved(true);
			window.setTimeout(() => setSaved(false), 1800);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			value: text,
			onChange: (e) => setText(e.target.value),
			rows: 3,
			placeholder: "Capture a thought…",
			"aria-label": "Quick note",
			className: "w-full resize-none rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[10px] text-faint",
				children: saved ? "Saved to Notes" : "Ctrl + Enter to save"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "submit",
				className: "flex items-center gap-1 rounded-lg bg-[var(--accent)] px-2 py-1 text-[11px] text-[var(--accent-fg)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 11 }), " Save"]
			})]
		})]
	});
}
function SystemWidget() {
	const windows = useOs((s) => s.windows.length);
	const online = useOs((s) => s.online);
	const [quota, setQuota] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		statsFn().then((s) => setQuota(decode(s))).catch(() => setQuota(null));
	}, []);
	const pct = quota ? Math.min(100, Math.round(quota.used / Math.max(1, quota.limit) * 100)) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
		className: "space-y-1.5 text-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "Windows"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "tabular-nums",
					children: windows
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "Network"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: online ? "text-success" : "text-warning",
					children: online ? "Online" : "Offline"
				})]
			}),
			quota ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "Storage"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "tabular-nums",
						children: [
							formatBytes(quota.used),
							" / ",
							formatBytes(quota.limit)
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-[var(--accent)]",
						style: { width: `${pct}%` }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-0.5 text-[10px] text-faint",
					children: [quota.files, " files"]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-faint",
				children: "Storage unavailable"
			})
		]
	});
}
// src/os/CommandPalette.tsx
var ACTIONS = [
	{
		id: "act-lock",
		title: "Lock session",
		subtitle: "Require your PIN to return",
		run: () => useOs.getState().setLocked(true)
	},
	{
		id: "act-mission",
		title: "Mission Control",
		subtitle: "See every open window",
		run: () => useOs.getState().setMission(true)
	},
	{
		id: "act-tile",
		title: "Tile all windows",
		subtitle: "Grid the visible windows",
		run: () => useOs.getState().tile("quad")
	},
	{
		id: "act-cascade",
		title: "Cascade windows",
		subtitle: "Stack windows diagonally",
		run: () => useOs.getState().cascade()
	},
	{
		id: "act-closeall",
		title: "Close all windows",
		subtitle: "Start from an empty desktop",
		run: () => useOs.getState().closeAll()
	},
	{
		id: "act-widgets",
		title: "Toggle desktop widgets",
		subtitle: "Clock, agenda, tasks, notes, system",
		run: () => useOs.getState().setSettings({ showWidgets: !useOs.getState().settings.showWidgets })
	},
	{
		id: "act-settings",
		title: "Appearance settings",
		subtitle: "Themes, accent, density, wallpaper",
		run: () => useOs.getState().openApp("settings")
	},
	{
		id: "act-help",
		title: "Keyboard shortcuts",
		subtitle: "The full key map",
		run: () => useOs.getState().openApp("help")
	}
];
function openHit(hit) {
	const s = useOs.getState();
	if (hit.kind === "app") s.openApp(hit.id);
	else if (hit.kind === "note") s.openApp("notes", { noteId: hit.id });
	else if (hit.kind === "task") s.openApp("tasks", { taskId: hit.id });
	else if (hit.kind === "event") s.openApp("calendar", { eventId: hit.id });
	else if (hit.kind === "setting") s.openApp("settings");
	else if (hit.path) s.openApp("files", { path: hit.path });
	s.setPalette(false);
}
function CommandPalette() {
	const open = useOs((s) => s.paletteOpen);
	const [q, setQ] = (0, import_react.useState)("");
	const [hits, setHits] = (0, import_react.useState)([]);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [cursor, setCursor] = (0, import_react.useState)(0);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setQ("");
		setHits([]);
		setCursor(0);
		const id = window.setTimeout(() => inputRef.current?.focus(), 20);
		searchHistoryFn().then((h) => setHistory(h)).catch(() => setHistory([]));
		return () => window.clearTimeout(id);
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const term = q.trim();
		if (term.length < 2) {
			setHits([]);
			setSearching(false);
			return;
		}
		setSearching(true);
		const id = window.setTimeout(() => {
			searchFn({ data: { query: term } }).then((res) => {
				const parsed = decode(res, { results: [] });
				setHits(parsed.results ?? []);
			}).catch(() => setHits([])).finally(() => setSearching(false));
		}, 140);
		return () => window.clearTimeout(id);
	}, [q, open]);
	const rows = (0, import_react.useMemo)(() => {
		const term = q.trim().toLowerCase();
		const apps = APP_CATALOG.filter((a) => !term || a.name.toLowerCase().includes(term) || a.category.toLowerCase().includes(term) || a.description.toLowerCase().includes(term)).slice(0, 8).map((a) => ({
			id: a.id,
			kind: "app",
			title: a.name,
			subtitle: a.category,
			group: "Applications"
		}));
		const actions = ACTIONS.filter((a) => !term || a.title.toLowerCase().includes(term) || a.subtitle.toLowerCase().includes(term)).slice(0, 5).map((a) => ({
			id: a.id,
			kind: "action",
			title: a.title,
			subtitle: a.subtitle,
			group: "Actions"
		}));
		return [
			...hits.map((h) => ({
				...h,
				group: "Results"
			})),
			...apps,
			...actions
		];
	}, [q, hits]);
	(0, import_react.useEffect)(() => {
		setCursor(0);
	}, [q, hits.length]);
	if (!open) return null;
	const run = (row) => {
		if (row.kind === "action") {
			ACTIONS.find((a) => a.id === row.id)?.run();
			useOs.getState().setPalette(false);
			return;
		}
		openHit(row);
	};
	let lastGroup = "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[80] grid place-items-start overflow-auto bg-[var(--scrim)] px-4 pt-[10vh] backdrop-blur-sm",
		onClick: () => useOs.getState().setPalette(false),
		role: "presentation",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Command palette",
			className: "glass-strong mx-auto w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 border-b border-line px-3 py-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							size: 16,
							className: "shrink-0 text-faint"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							value: q,
							"aria-label": "Search apps, files, notes and commands",
							onChange: (e) => setQ(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "ArrowDown") {
									e.preventDefault();
									setCursor((c) => Math.min(rows.length - 1, c + 1));
								} else if (e.key === "ArrowUp") {
									e.preventDefault();
									setCursor((c) => Math.max(0, c - 1));
								} else if (e.key === "Enter" && rows[cursor]) {
									e.preventDefault();
									run(rows[cursor]);
								} else if (e.key === "Escape") {
									e.preventDefault();
									useOs.getState().setPalette(false);
								}
							},
							placeholder: "Search apps, files, notes, commands…",
							className: "min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-faint"
						}),
						searching ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 text-[10px] text-faint",
							children: "searching…"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
							className: "hidden shrink-0 rounded border border-line px-1.5 py-0.5 text-[10px] text-faint sm:block",
							children: "Esc"
						})
					]
				}),
				!q && history.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-1 border-b border-line px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mr-1 text-[10px] uppercase tracking-wide text-faint",
						children: "Recent"
					}), history.slice(0, 6).map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-full bg-surface-1 px-2 py-0.5 text-[11px] text-muted hover:bg-surface-2 hover:text-fg",
						onClick: () => setQ(h.query),
						children: h.query
					}, h.query))]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-[52vh] overflow-auto p-1.5",
					role: "listbox",
					"aria-label": "Results",
					children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "px-3 py-6 text-center text-sm text-muted",
						children: [
							"Nothing matches “",
							q,
							"”. Try a file name, a note title, or an app."
						]
					}) : rows.map((row, i) => {
						const showGroup = row.group !== lastGroup;
						lastGroup = row.group;
						const active = i === cursor;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [showGroup ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-2 pb-1 pt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-faint",
							children: row.group
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "option",
							"aria-selected": active,
							onPointerEnter: () => setCursor(i),
							onClick: () => run(row),
							className: `flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left ${active ? "bg-surface-2" : "hover:bg-surface-1"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowIcon, { row }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-sm",
										children: row.title
									}), row.subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-[11px] text-faint",
										children: row.subtitle
									}) : null]
								}),
								active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerDownLeft, {
									size: 12,
									className: "shrink-0 text-faint"
								}) : null
							]
						})] }, `${row.group}:${row.kind}:${row.id}`);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "flex items-center justify-between gap-3 border-t border-line px-3 py-1.5 text-[10px] text-faint",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "rounded border border-line px-1",
								children: "↑↓"
							}),
							" move",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "rounded border border-line px-1",
								children: "↵"
							}),
							" open"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 10 }),
							" ",
							APP_BY_ID.ai?.name ?? "Trosmos AI",
							" understands plain language"
						]
					})]
				})
			]
		})
	});
}
function RowIcon({ row }) {
	if (row.kind === "app") {
		const def = APP_BY_ID[row.id];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
			id: row.id,
			icon: def?.icon ?? "folder",
			size: 15
		});
	}
	if (row.kind === "action") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Command, {
		size: 15,
		className: "text-accent-text"
	});
	if (row.kind === "note") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
		size: 15,
		className: "text-warning"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppWindow, {
		size: 15,
		className: "text-muted"
	});
}
// src/os/NotificationCenter.tsx
function parseNotifData(raw) {
	if (!raw) return {};
	try {
		return JSON.parse(raw);
	} catch {
		return {};
	}
}
function useNotifications() {
	const query = useQuery({
		queryKey: ["trosmos-notifs"],
		queryFn: () => listNotificationsFn(),
		refetchInterval: 15e3
	});
	const rows = query.data ?? [];
	return {
		query,
		rows,
		unread: rows.filter((n) => n.is_read !== true && n.is_read !== "t" && n.is_read !== 1).length
	};
}
/** The notification centre: grouped by day, with inline task actions. */
function NotificationCenter() {
	const open = useOs((s) => s.notifOpen);
	const settings = useOs((s) => s.settings);
	const { query, rows } = useNotifications();
	const groups = (0, import_react.useMemo)(() => {
		const today = /* @__PURE__ */ new Date();
		const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
		const buckets = [{
			label: "Today",
			items: []
		}, {
			label: "Earlier",
			items: []
		}];
		for (const n of rows) buckets[new Date(n.created_at).getTime() >= startOfDay ? 0 : 1].items.push(n);
		return buckets.filter((b) => b.items.length);
	}, [rows]);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "glass-strong absolute right-2 top-11 z-[70] flex max-h-[min(78vh,620px)] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl shadow-2xl",
		onClick: (e) => e.stopPropagation(),
		"aria-label": "Notification centre",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center gap-2 border-b border-line px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "flex-1 font-display text-sm",
						children: "Notifications"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-fg",
						title: "Mark all as read",
						"aria-label": "Mark all as read",
						onClick: () => void markNotifFn({ data: { all: true } }).then(() => query.refetch()),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-fg",
						title: "Close",
						"aria-label": "Close notifications",
						onClick: () => useOs.getState().setNotif(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-line px-3 py-1.5 text-[11px] text-faint",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: settings.doNotDisturb ? "Do not disturb is on" : "Alerts are on" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `rounded-full px-2 py-0.5 ${settings.doNotDisturb ? "bg-warning-soft text-warning" : "bg-surface-1 text-muted"}`,
					onClick: () => useOs.getState().setSettings({ doNotDisturb: !settings.doNotDisturb }),
					children: settings.doNotDisturb ? "Pause" : "Focus"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-0 flex-1 overflow-auto p-2",
				children: groups.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid place-items-center gap-2 px-4 py-10 text-center text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, {
						size: 26,
						className: "text-faint"
					}), "You're all caught up."]
				}) : groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "px-1 pb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-faint",
						children: group.label
					}), group.items.map((n) => {
						const data = parseNotifData(n.data_json);
						const unread = n.is_read !== true && n.is_read !== "t" && n.is_read !== 1;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `mb-1.5 rounded-xl border px-2.5 py-2 text-sm ${unread ? "border-line-strong bg-surface-2" : "border-transparent bg-surface-1"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-1.5",
								children: [
									unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" }) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "truncate font-medium",
											children: n.title
										}), n.body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "line-clamp-2 text-xs leading-snug text-muted",
											children: n.body
										}) : null]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Dismiss notification",
										className: "rounded p-0.5 text-faint hover:text-danger",
										onClick: () => void dismissNotifFn({ data: { id: n.id } }).then(() => query.refetch()),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { size: 12 })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex flex-wrap gap-1 text-[11px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "rounded-md bg-surface-2 px-1.5 py-0.5 hover:bg-surface-3",
										onClick: () => {
											const s = useOs.getState();
											if (data.kind === "task") s.openApp("tasks", { taskId: data.id });
											else if (data.kind === "event") s.openApp("calendar", { eventId: data.id });
											else if (n.category === "jobs") s.openApp("monitor");
											s.setNotif(false);
											notificationActionFn({ data: {
												id: n.id,
												action: "read"
											} }).then(() => query.refetch());
										},
										children: "Open"
									}),
									data.kind === "task" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "rounded-md bg-surface-2 px-1.5 py-0.5 hover:bg-surface-3",
										onClick: () => void notificationActionFn({ data: {
											id: n.id,
											action: "complete"
										} }).then(() => query.refetch()),
										children: "Complete"
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "rounded-md bg-surface-2 px-1.5 py-0.5 hover:bg-surface-3",
										onClick: () => void notificationActionFn({ data: {
											id: n.id,
											action: "snooze"
										} }).then(() => query.refetch()),
										children: "Snooze 30m"
									})
								]
							})]
						}, n.id);
					})]
				}, group.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-line px-3 py-1.5 text-[10px] text-faint",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, {
					size: 10,
					className: "mr-1 inline"
				}), "Reminders check every minute while Trosmos is open."]
			})
		]
	});
}
// src/os/MissionControl.tsx
/**
* Mission Control — every open window on one screen.
*
* Cards use each app's accent and live window state, so you can find the window
* you want without alt-tabbing through titles. Escape, the backdrop and the
* close button all dismiss it.
*/
function MissionControl() {
	const open = useOs((s) => s.missionOpen);
	const windows = useOs((s) => s.windows);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") useOs.getState().setMission(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[85] overflow-auto bg-[var(--scrim)] p-4 backdrop-blur-md sm:p-8",
		onClick: () => useOs.getState().setMission(false),
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Mission Control",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mx-auto mb-4 flex max-w-6xl flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-display text-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
						size: 16,
						className: "text-accent-text"
					}), " Mission Control"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-faint",
					children: [
						windows.length,
						" window",
						windows.length === 1 ? "" : "s"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex flex-wrap items-center gap-1",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1 text-xs hover:bg-surface-3",
							onClick: () => {
								const ids = useOs.getState().windows.filter((w) => !w.minimized).map((w) => w.id);
								if (ids.length > 1) useOs.getState().groupWindows(ids);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Combine, { size: 12 }), " Group visible"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1 text-xs hover:bg-surface-3",
							onClick: () => {
								const s = useOs.getState();
								s.windows.forEach((w) => s.ungroup(w.id));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ungroup, { size: 12 }), " Ungroup all"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1 text-xs hover:bg-surface-3",
							onClick: () => useOs.getState().tile("quad"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 12 }), " Tile"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close Mission Control",
							className: "rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-fg",
							onClick: () => useOs.getState().setMission(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto grid max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
			onClick: (e) => e.stopPropagation(),
			children: windows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "col-span-full rounded-2xl border border-dashed border-line-strong p-10 text-center text-sm text-muted",
				children: [
					"No windows open. Press ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
						className: "rounded border border-line px-1",
						children: "Ctrl"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
						className: "rounded border border-line px-1",
						children: "Space"
					}),
					" for the launcher."
				]
			}) : windows.map((w) => {
				const def = APP_BY_ID[w.appId];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "glass-strong group flex flex-col overflow-hidden rounded-2xl border border-line text-left shadow-lg transition-transform hover:-translate-y-0.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "flex items-center gap-2 border-b border-line px-3 py-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
									id: w.appId,
									icon: def?.icon ?? "window",
									size: 13
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "min-w-0 flex-1 truncate text-sm",
									children: w.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Close ${w.title}`,
									className: "rounded p-0.5 text-faint opacity-0 transition-opacity hover:text-danger group-hover:opacity-100",
									onClick: () => useOs.getState().close(w.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex flex-1 items-center justify-center gap-2 px-3 py-8 text-xs text-muted hover:bg-surface-1",
							onClick: () => {
								useOs.getState().focus(w.id);
								useOs.getState().setMission(false);
							},
							children: [w.minimized ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: w.minimized ? "Minimized — click to restore" : w.maximized ? "Maximized — click to focus" : "Floating — click to focus" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
							className: "flex items-center justify-between border-t border-line px-3 py-1 text-[10px] text-faint",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: def?.category ?? "App" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: w.snapped ? `snapped ${w.snapped}` : w.groupId ? "grouped" : "free" })]
						})
					]
				}, w.id);
			})
		})]
	});
}
// src/os/ContextMenu.tsx
/** A themed context menu, positioned inside the viewport and keyboard-dismissable. */
function ContextMenu() {
	const menu = useOs((s) => s.contextMenu);
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!menu) return;
		const onDown = (e) => {
			if (ref.current?.contains(e.target)) return;
			useOs.getState().setContext(null);
		};
		const onKey = (e) => {
			if (e.key === "Escape") useOs.getState().setContext(null);
		};
		window.addEventListener("pointerdown", onDown);
		window.addEventListener("keydown", onKey);
		return () => {
			window.removeEventListener("pointerdown", onDown);
			window.removeEventListener("keydown", onKey);
		};
	}, [menu]);
	if (!menu) return null;
	const width = 200;
	const height = Math.min(menu.items.length * 32 + 12, 320);
	const left = Math.min(menu.x, window.innerWidth - width - 8);
	const top = Math.min(menu.y, window.innerHeight - height - 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		ref,
		role: "menu",
		className: "glass-strong fixed z-[95] min-w-[180px] rounded-xl py-1 text-sm shadow-2xl",
		style: {
			left,
			top
		},
		children: menu.items.map((item, i) => item.label === "-" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			role: "separator",
			className: "my-1 h-px bg-[var(--border)]"
		}, `sep-${i}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			role: "none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "menuitem",
				className: `block w-full px-3 py-1.5 text-left hover:bg-surface-2 ${item.danger ? "text-danger" : ""}`,
				onClick: () => {
					menu.onAction?.(item.action);
					useOs.getState().setContext(null);
				},
				children: item.label
			})
		}, item.action + i))
	});
}
// src/os/WindowSwitcher.tsx
/** Alt-Tab style window switcher: one card per app, live window counts. */
function WindowSwitcher() {
	const open = useOs((s) => s.switcherOpen);
	const windows = useOs((s) => s.windows);
	const focusedId = useOs((s) => s.focusedId);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") useOs.getState().setSwitcher(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);
	if (!open || windows.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[75] grid place-items-center bg-[var(--scrim)] p-6 backdrop-blur-sm",
		onClick: () => useOs.getState().setSwitcher(false),
		role: "dialog",
		"aria-label": "Switch window",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex max-w-3xl flex-wrap justify-center gap-2",
			onClick: (e) => e.stopPropagation(),
			children: windows.map((w) => {
				const def = APP_BY_ID[w.appId];
				const active = w.id === focusedId;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: `glass-strong flex w-40 flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center text-xs ${active ? "ring-2 ring-[var(--accent)]" : "hover:bg-surface-2"}`,
					onClick: () => {
						useOs.getState().focus(w.id);
						useOs.getState().setSwitcher(false);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
							id: w.appId,
							icon: def?.icon ?? "window",
							size: 18
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "line-clamp-2",
							children: w.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] text-faint",
							children: w.minimized ? "minimized" : "open"
						})
					]
				}, w.id);
			})
		})
	});
}
// src/os/LockOverlay.tsx
/** The session lock: wallpaper, clock, and either a PIN pad or one-tap unlock. */
function LockOverlay() {
	const locked = useOs((s) => s.locked);
	const settings = useOs((s) => s.settings);
	const user = useCurrentUser();
	const [pin, setPin] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(false);
	const [now, setNow] = (0, import_react.useState)(null);
	const inputRef = (0, import_react.useRef)(null);
	const hasPin = Boolean(settings.lockPinHash);
	(0, import_react.useEffect)(() => {
		if (!locked) return;
		setPin("");
		setError(false);
		setNow(/* @__PURE__ */ new Date());
		const id = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e4);
		const focus = window.setTimeout(() => inputRef.current?.focus(), 60);
		return () => {
			window.clearInterval(id);
			window.clearTimeout(focus);
		};
	}, [locked]);
	if (!locked) return null;
	const unlock = async () => {
		if (!await verifyPin(pin, settings.lockPinHash)) {
			setError(true);
			setPin("");
			window.setTimeout(() => setError(false), 900);
			return;
		}
		setPin("");
		useOs.getState().setLocked(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[120] grid place-items-center overflow-hidden px-4",
		role: "dialog",
		"aria-label": "Session locked",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallpaper, {
			id: settings.wallpaper,
			dim: (settings.wallpaperDim ?? .18) + .1
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-strong relative z-10 w-[min(92vw,360px)] rounded-3xl p-7 text-center shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto grid size-12 place-items-center rounded-2xl border border-line bg-surface-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrosmosMark, { size: 22 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 font-display text-4xl font-semibold tabular-nums",
					children: now ? formatClock(now, settings.clockFormat) : "--:--"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted",
					children: now ? formatLongDate(now) : ""
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm",
					children: user?.displayName || "Session locked"
				}),
				user?.primaryEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-faint",
					children: user.primaryEmail
				}) : null,
				hasPin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-5",
					onSubmit: (e) => {
						e.preventDefault();
						if (pin.length >= 4) unlock();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							value: pin,
							onChange: (e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8)),
							inputMode: "numeric",
							autoComplete: "off",
							"aria-label": "Session PIN",
							placeholder: "••••",
							className: `w-full rounded-xl border bg-surface-1 px-3 py-2.5 text-center text-lg tracking-[0.5em] outline-none transition-colors ${error ? "border-[var(--danger)]" : "border-line focus:border-[var(--accent)]"}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1.5 h-4 text-[11px] ${error ? "text-danger" : "text-faint"}`,
							children: error ? "That PIN is not right." : "Enter your PIN to unlock"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-center justify-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: pin.length < 4,
								className: "flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { size: 14 }), " Unlock"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Clear PIN",
								className: "grid size-9 place-items-center rounded-xl bg-surface-2 text-muted hover:bg-surface-3",
								onClick: () => setPin((p) => p.slice(0, -1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { size: 14 })
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)]",
						onClick: () => useOs.getState().setLocked(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { size: 14 }), " Unlock"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] leading-relaxed text-faint",
						children: "Add a 4–8 digit PIN in Settings → Security to require it when you come back."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "mt-4 flex w-full items-center justify-center gap-1 text-[11px] text-muted hover:text-fg",
					onClick: () => void signOut("/"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 11 }), " Sign in as someone else"]
				})
			]
		})]
	});
}
// src/os/Toasts.tsx
var ICONS = {
	info: Info,
	success: CircleCheck,
	warning: TriangleExclamationPoint,
	danger: CircleX
};
var TONE = {
	info: "text-info",
	success: "text-success",
	warning: "text-warning",
	danger: "text-danger"
};
var LIFETIME_MS = 6e3;
function ToastCard({ toast }) {
	const dismiss = useOs((s) => s.dismissToast);
	const Icon = ICONS[toast.kind ?? "info"];
	(0, import_react.useEffect)(() => {
		const id = window.setTimeout(() => dismiss(toast.id), LIFETIME_MS);
		return () => window.clearTimeout(id);
	}, [dismiss, toast.id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass pointer-events-auto flex w-[min(22rem,calc(100vw-2rem))] items-start gap-2.5 rounded-xl px-3 py-2.5 shadow-[var(--shadow-window)]",
		role: "status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				size: 15,
				className: `mt-0.5 shrink-0 ${TONE[toast.kind ?? "info"]}`,
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[13px] font-medium leading-snug text-fg",
					children: toast.title
				}), toast.body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-xs leading-snug text-muted",
					children: toast.body
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => dismiss(toast.id),
				"aria-label": "Dismiss message",
				className: "shrink-0 rounded-md p-1 text-faint transition-colors hover:bg-surface-2 hover:text-fg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 })
			})
		]
	});
}
/** Shell-level transient messages, stacked above the dock. */
function Toasts() {
	const toasts = useOs((s) => s.toasts);
	if (useOs((s) => s.locked) || !toasts.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+4.75rem)] z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-24",
		"aria-live": "polite",
		children: toasts.map((toast) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastCard, { toast }, toast.id))
	});
}
// src/os/use-theme.ts
/**
* Keeps the DOM in sync with the appearance settings.
*
* Re-applies when settings change, when the OS colour preference flips (for
* `auto`), on a one-minute tick so a sunrise/sunset schedule lands on time, and
* marks the document hidden so wallpapers stop animating in a background tab.
*/
function useThemeSync() {
	const settings = useOs((s) => s.settings);
	const hydrated = useOs((s) => s.hydrated);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		applyTheme(settings);
	}, [settings, hydrated]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
		const mq = window.matchMedia("(prefers-color-scheme: light)");
		const onChange = () => {
			const live = useOs.getState().settings;
			if (live.theme !== "auto" || live.themeScheduleEnabled) return;
			applyTheme(live);
		};
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, [hydrated]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const tick = () => {
			const live = useOs.getState().settings;
			if (live.theme !== "auto" || !live.themeScheduleEnabled) return;
			const next = resolveAutoTheme(live);
			if (document.documentElement.dataset.theme !== next) applyTheme(live);
		};
		const id = window.setInterval(tick, 6e4);
		const onVisible = () => {
			document.documentElement.classList.toggle("tab-hidden", document.hidden);
			tick();
		};
		document.addEventListener("visibilitychange", onVisible);
		onVisible();
		return () => {
			window.clearInterval(id);
			document.removeEventListener("visibilitychange", onVisible);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		root.classList.toggle("large-pointer", settings.largePointer);
		root.classList.toggle("high-contrast", settings.highContrast);
		root.classList.toggle("reduce-motion", settings.reduceMotion || settings.motion === "none");
	}, [
		settings.largePointer,
		settings.highContrast,
		settings.reduceMotion,
		settings.motion
	]);
}
// src/os/Desktop.tsx
/**
* The desktop shell.
*
* Composition only: state and persistence live here, while the menu bar, dock,
* launcher, widgets, palette, notification centre, Mission Control, context menu
* and lock screen are their own components. That keeps this file about the OS
* lifecycle — boot, hydrate, autosave, shortcuts — instead of 900 lines of JSX.
*/
function DesktopShell() {
	const windows = useOs((s) => s.windows);
	const snap = useOs((s) => s.snap);
	const settings = useOs((s) => s.settings);
	const startOpen = useOs((s) => s.startOpen);
	const notifOpen = useOs((s) => s.notifOpen);
	const desktopIcons = useOs((s) => s.desktopIcons);
	const selection = useOs((s) => s.selection);
	const rubber = useOs((s) => s.rubber);
	const dockApps = useOs((s) => s.dockApps);
	const wallpaperOverride = useOs((s) => s.wallpaperOverride);
	const [clock, setClock] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const rubberOrigin = (0, import_react.useRef)(null);
	const iconDrag = (0, import_react.useRef)(null);
	useThemeSync();
	const { unread } = useNotifications();
	const boot = useQuery({
		queryKey: ["trosmos-boot"],
		queryFn: () => bootOs()
	});
	async function hydrateWorkspace(workspaceId) {
		useOs.getState().setWorkspace(workspaceId);
		const [layout, desk] = await Promise.all([loadLayoutFn({ data: { workspaceId } }), loadDesktopFn({ data: { workspaceId } }).catch(() => null)]);
		useOs.getState().hydrateLayout(Array.isArray(layout) ? layout : []);
		if (desk) {
			const parsed = decode(desk, {});
			if (parsed.icons?.length) useOs.getState().setIcons(parsed.icons);
			if (parsed.dock?.length) useOs.getState().setDock(parsed.dock);
			useOs.getState().setWallpaperOverride(parsed.wallpaper ?? null);
		}
		useOs.getState().setLayoutReady(true);
	}
	(0, import_react.useEffect)(() => {
		if (!boot.data) return;
		const data = boot.data;
		useOs.getState().setSettings(data.settings);
		useOs.getState().setHydrated(true);
		const active = data.workspaces.find((w) => w.is_active === true || w.is_active === "t");
		if (!active) {
			useOs.getState().setLayoutReady(true);
			return;
		}
		const live = useOs.getState();
		if (live.workspaceId === active.id && live.windows.length) {
			useOs.getState().setLayoutReady(true);
			return;
		}
		hydrateWorkspace(active.id);
	}, [boot.data]);
	(0, import_react.useEffect)(() => {
		const tick = window.setInterval(() => setClock(/* @__PURE__ */ new Date()), 1e3);
		const sync = async () => {
			const result = await flushQueue((rec) => applyMutationFn({ data: {
				op: rec.op,
				idempotencyKey: rec.idempotencyKey,
				payload: rec.payload
			} }));
			const left = await listQueued();
			useOs.getState().setSyncPending(left.filter((r) => r.status !== "applied").length);
			if (result.failed > 0) useOs.getState().pushToast({
				title: `${result.failed} change${result.failed === 1 ? "" : "s"} could not sync`,
				body: "They stay queued and retry automatically.",
				kind: "warning"
			});
		};
		const on = () => {
			const next = navigator.onLine;
			useOs.getState().setOnline(next);
			if (next) sync();
		};
		window.addEventListener("online", on);
		window.addEventListener("offline", on);
		on();
		const poll = window.setInterval(() => {
			if (!navigator.onLine) listQueued().then((rows) => useOs.getState().setSyncPending(rows.filter((r) => r.status !== "applied").length));
		}, 5e3);
		return () => {
			window.clearInterval(tick);
			window.clearInterval(poll);
			window.removeEventListener("online", on);
			window.removeEventListener("offline", on);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const minutes = settings.autoLockMinutes;
		if (!minutes) return;
		let timer = 0;
		const reset = () => {
			window.clearTimeout(timer);
			if (useOs.getState().locked) return;
			timer = window.setTimeout(() => useOs.getState().setLocked(true), minutes * 6e4);
		};
		reset();
		const events = [
			"pointerdown",
			"pointermove",
			"keydown",
			"wheel",
			"focus"
		];
		events.forEach((e) => window.addEventListener(e, reset, { passive: true }));
		return () => {
			window.clearTimeout(timer);
			events.forEach((e) => window.removeEventListener(e, reset));
		};
	}, [settings.autoLockMinutes]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const tag = e.target?.tagName;
			const typing = tag === "INPUT" || tag === "TEXTAREA" || Boolean(e.target?.isContentEditable);
			const hit = matchShortcut({
				metaKey: e.metaKey,
				ctrlKey: e.ctrlKey,
				altKey: e.altKey,
				shiftKey: e.shiftKey,
				key: e.key
			});
			const s = useOs.getState();
			if (!hit && !typing) {
				if (e.key === "Enter" && s.selection.length) {
					e.preventDefault();
					const ic = s.desktopIcons.find((i) => i.id === s.selection[0]);
					if (ic?.path) s.openApp(ic.appId || "files", { path: ic.path });
					else if (ic?.appId) s.openApp(ic.appId);
					return;
				}
				if ((e.key === "Delete" || e.key === "Backspace") && s.selection.length && !s.focusedId) {
					e.preventDefault();
					s.setIcons(s.desktopIcons.filter((ic) => !s.selection.includes(ic.id)));
					s.selectIcons([]);
					return;
				}
				if ([
					"ArrowUp",
					"ArrowDown",
					"ArrowLeft",
					"ArrowRight"
				].includes(e.key) && s.desktopIcons.length) {
					e.preventDefault();
					const icons = [...s.desktopIcons].sort((a, b) => a.y - b.y || a.x - b.x);
					const cur = icons.findIndex((ic) => s.selection.includes(ic.id));
					let next = cur < 0 ? 0 : cur;
					if (e.key === "ArrowDown" || e.key === "ArrowRight") next = Math.min(icons.length - 1, next + 1);
					else next = Math.max(0, next - 1);
					s.selectIcons([icons[next].id]);
					return;
				}
			}
			if (!hit) return;
			if (typing && hit.action !== "escape" && hit.action !== "save" && hit.action !== "find") return;
			switch (hit.action) {
				case "palette":
					e.preventDefault();
					s.setPalette(!s.paletteOpen);
					break;
				case "ai":
					e.preventDefault();
					s.openApp("ai");
					break;
				case "search":
					e.preventDefault();
					s.openApp("search");
					break;
				case "launcher":
					e.preventDefault();
					s.setStart(!s.startOpen);
					break;
				case "overview":
					e.preventDefault();
					s.setMission(!s.missionOpen);
					break;
				case "cycle":
					e.preventDefault();
					s.setSwitcher(true);
					s.cycle();
					break;
				case "close":
					e.preventDefault();
					s.closeFocused();
					break;
				case "minimize":
					e.preventDefault();
					if (s.focusedId) s.minimize(s.focusedId);
					break;
				case "maximize":
					e.preventDefault();
					if (s.focusedId) s.toggleMax(s.focusedId);
					break;
				case "snap-left":
					e.preventDefault();
					s.tile("left");
					break;
				case "snap-right":
					e.preventDefault();
					s.tile("right");
					break;
				case "snap-max":
					e.preventDefault();
					s.tile("max");
					break;
				case "tile-quad":
					e.preventDefault();
					s.tile("quad");
					break;
				case "escape":
					if (s.missionOpen) return s.setMission(false);
					if (s.paletteOpen) return s.setPalette(false);
					if (s.startOpen) return s.setStart(false);
					if (s.notifOpen) return s.setNotif(false);
					if (s.switcherOpen) return s.setSwitcher(false);
					if (s.contextMenu) return s.setContext(null);
					s.closeFocused();
					break;
				case "lock":
					e.preventDefault();
					s.setLocked(true);
					break;
				case "files":
					e.preventDefault();
					s.openApp("files");
					break;
				case "terminal":
					e.preventDefault();
					s.openApp("terminal");
					break;
				case "notes":
					e.preventDefault();
					s.openApp("notes");
					break;
				case "tasks":
					e.preventDefault();
					s.openApp("tasks");
					break;
				case "settings":
					e.preventDefault();
					s.openApp("settings");
					break;
				case "select-all":
					if (!typing) {
						e.preventDefault();
						s.selectIcons(s.desktopIcons.map((i) => i.id));
					}
					break;
				default: if (hit.action.startsWith("dock-")) {
					e.preventDefault();
					const id = s.dockApps[Number(hit.action.slice(5)) - 1];
					if (id) s.openApp(id);
				} else if (hit.action.startsWith("workspace-") && !typing) {
					e.preventDefault();
					const idx = Number(hit.action.slice(10)) - 1;
					workspacesFn().then((list) => {
						const ws = list[idx];
						if (ws) switchWorkspaceFn({ data: { id: ws.id } }).then(() => hydrateWorkspace(ws.id));
					});
				}
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	(0, import_react.useEffect)(() => {
		const id = window.setTimeout(() => {
			const ws = useOs.getState().workspaceId;
			if (!ws) return;
			saveLayoutFn({ data: {
				workspaceId: ws,
				layout: useOs.getState().serialize()
			} });
		}, 800);
		return () => window.clearTimeout(id);
	}, [windows]);
	(0, import_react.useEffect)(() => {
		const id = window.setTimeout(() => {
			const ws = useOs.getState().workspaceId;
			if (!ws) return;
			saveDesktopFn({ data: {
				workspaceId: ws,
				icons: useOs.getState().desktopIcons.map((ic) => ({
					id: ic.id,
					appId: ic.appId,
					path: ic.path,
					kind: ic.kind ?? (ic.path ? "file" : "app"),
					x: ic.x,
					y: ic.y,
					label: ic.label
				})),
				dock: useOs.getState().dockApps,
				wallpaper: useOs.getState().wallpaperOverride
			} });
		}, 900);
		return () => window.clearTimeout(id);
	}, [
		desktopIcons,
		dockApps,
		wallpaperOverride
	]);
	const paper = wallpaperOverride || settings.wallpaper || "aurora";
	/** Route a desktop file/app to the app that can actually open it. */
	function openPath(path, appId) {
		const name = path.toLowerCase();
		const s = useOs.getState();
		if (/\.(png|jpe?g|gif|webp|avif|svg)$/.test(name)) s.openApp("photos", { path });
		else if (name.endsWith(".zip")) s.openApp("archive", { path });
		else if (/\.(mp3|wav|ogg|m4a|mp4|webm|mov)$/.test(name)) s.openApp("media", { path });
		else if (name.endsWith(".pdf")) s.openApp("viewer", { path });
		else s.openApp(appId || "files", { path });
	}
	const activateIcon = (ic) => {
		if (ic.path) {
			if (/\.(md|markdown|txt)$/i.test(ic.path) && ic.appId === "notes") useOs.getState().openApp(ic.appId, { path: ic.path });
			else if (ic.appId) openPath(ic.path, ic.appId);
			else openPath(ic.path);
		} else if (ic.appId) useOs.getState().openApp(ic.appId);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative h-full min-h-0 overflow-hidden bg-[var(--bg-app)] ${settings.largePointer ? "large-pointer" : ""}`,
		onClick: () => {
			useOs.getState().setStart(false);
			useOs.getState().setContext(null);
			useOs.getState().selectIcons([]);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallpaper, {
				id: paper,
				dim: settings.wallpaperDim
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#desktop-main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-surface-3 focus:px-2 focus:py-1",
				children: "Skip to desktop"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuBar, {
				now: clock,
				unread,
				onStart: () => useOs.getState().setStart(!startOpen),
				onNotifications: () => useOs.getState().setNotif(!notifOpen),
				onPalette: () => useOs.getState().setPalette(true),
				onMission: () => useOs.getState().setMission(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: "desktop-main",
				className: "absolute inset-0 top-9",
				onContextMenu: (e) => {
					if (e.target.closest("[data-desk-icon]")) return;
					e.preventDefault();
					useOs.getState().setContext({
						x: e.clientX,
						y: e.clientY,
						items: [
							{
								label: "Mission Control",
								action: "mission"
							},
							{
								label: "Tile windows",
								action: "tile"
							},
							{
								label: "New Files window",
								action: "files"
							},
							{
								label: "Change wallpaper",
								action: "wallpaper"
							}
						],
						onAction: (action) => {
							const s = useOs.getState();
							if (action === "mission") s.setMission(true);
							if (action === "tile") s.tile("quad");
							if (action === "files") s.openApp("files");
							if (action === "wallpaper") s.openApp("settings");
						}
					});
				},
				onPointerDown: (e) => {
					if (e.button !== 0) return;
					if (e.target.closest("[data-desk-icon]")) return;
					const rect = e.currentTarget.getBoundingClientRect();
					const x = e.clientX - rect.left;
					const y = e.clientY - rect.top;
					rubberOrigin.current = {
						x,
						y
					};
					e.currentTarget.setPointerCapture(e.pointerId);
					useOs.getState().setRubber({
						x,
						y,
						w: 0,
						h: 0
					});
					useOs.getState().selectIcons([]);
				},
				onPointerMove: (e) => {
					const rect = e.currentTarget.getBoundingClientRect();
					const px = e.clientX - rect.left;
					const py = e.clientY - rect.top;
					if (iconDrag.current) {
						const dx = e.clientX - iconDrag.current.x;
						const dy = e.clientY - iconDrag.current.y;
						iconDrag.current = {
							...iconDrag.current,
							x: e.clientX,
							y: e.clientY
						};
						useOs.getState().moveIcons(iconDrag.current.ids, dx, dy);
						return;
					}
					if (!rubberOrigin.current) return;
					const x = Math.min(rubberOrigin.current.x, px);
					const y = Math.min(rubberOrigin.current.y, py);
					const w = Math.abs(px - rubberOrigin.current.x);
					const h = Math.abs(py - rubberOrigin.current.y);
					useOs.getState().setRubber({
						x,
						y,
						w,
						h
					});
					const ids = useOs.getState().desktopIcons.filter((ic) => ic.x + 80 > x && ic.x < x + w && ic.y + 72 > y && ic.y < y + h).map((ic) => ic.id);
					useOs.getState().selectIcons(ids);
				},
				onPointerUp: () => {
					rubberOrigin.current = null;
					iconDrag.current = null;
					useOs.getState().setRubber(null);
				},
				onDragOver: (e) => e.preventDefault(),
				onDrop: (e) => {
					e.preventDefault();
					const vfsPath = e.dataTransfer.getData("application/x-trosmos-path");
					const rect = e.currentTarget.getBoundingClientRect();
					const x = e.clientX - rect.left;
					const y = e.clientY - rect.top;
					if (vfsPath) {
						const name = vfsPath.slice(vfsPath.lastIndexOf("/") + 1) || "Item";
						const icons = useOs.getState().desktopIcons;
						useOs.getState().setIcons([...icons, {
							id: `desk_file_${Date.now().toString(16)}`,
							appId: name.includes(".") ? "editor" : "files",
							path: vfsPath,
							kind: "file",
							x,
							y,
							label: name
						}]);
						return;
					}
					const files = e.dataTransfer.files;
					if (!files?.length) return;
					(async () => {
						for (const file of Array.from(files)) try {
							const buf = await file.arrayBuffer();
							const isText = file.type.startsWith("text/") || /\.(md|json|txt|js|ts|css|html|svg)$/i.test(file.name);
							let created = null;
							if (isText) created = decode(await createFileFn({ data: {
								parent: "/Home/Desktop",
								name: file.name,
								content: new TextDecoder().decode(buf)
							} }));
							else {
								const bytes = new Uint8Array(buf);
								let bin = "";
								for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
								created = decode(await createFileFn({ data: {
									parent: "/Home/Desktop",
									name: file.name,
									content: btoa(bin),
									encoding: "base64"
								} }));
							}
							if (created?.path) {
								const icons = useOs.getState().desktopIcons;
								useOs.getState().setIcons([...icons, {
									id: `desk_file_${Date.now().toString(16)}_${icons.length}`,
									appId: /\.(png|jpe?g|gif|webp|svg)$/i.test(file.name) ? "photos" : "editor",
									path: created.path,
									kind: "file",
									x: x + icons.length * 8,
									y: y + icons.length * 8,
									label: created.name || file.name
								}]);
							}
						} catch {}
					})();
				},
				children: [settings.showDesktopIcons ? desktopIcons.map((ic) => {
					const def = ic.appId ? APP_BY_ID[ic.appId] : null;
					const selected = selection.includes(ic.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-desk-icon": true,
						style: {
							left: ic.x,
							top: ic.y
						},
						"aria-pressed": selected,
						className: `absolute flex w-20 flex-col items-center gap-1 rounded-xl px-1 py-1 text-center transition-colors ${selected ? "bg-surface-2 ring-1 ring-line-strong" : "hover:bg-surface-1"}`,
						onPointerDown: (e) => {
							e.stopPropagation();
							if (e.shiftKey || e.metaKey || e.ctrlKey) useOs.getState().toggleIcon(ic.id);
							else if (!selection.includes(ic.id)) useOs.getState().selectIcons([ic.id]);
							iconDrag.current = {
								ids: useOs.getState().selection.includes(ic.id) ? useOs.getState().selection : [ic.id],
								x: e.clientX,
								y: e.clientY
							};
						},
						onDoubleClick: () => activateIcon(ic),
						onContextMenu: (e) => {
							e.preventDefault();
							e.stopPropagation();
							useOs.getState().setContext({
								x: e.clientX,
								y: e.clientY,
								items: [{
									label: "Open",
									action: "open"
								}, {
									label: "Remove from desktop",
									action: "remove",
									danger: true
								}],
								onAction: (action) => {
									if (action === "open") activateIcon(ic);
									if (action === "remove") useOs.getState().setIcons(useOs.getState().desktopIcons.filter((x) => x.id !== ic.id));
								}
							});
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
							id: ic.appId || "files",
							icon: def?.icon || "folder",
							size: 18
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "line-clamp-2 text-[11px] leading-tight text-fg drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]",
							children: def?.name || ic.label || "Item"
						})]
					}, ic.id);
				}) : null, rubber ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute border border-[var(--accent)] bg-[var(--accent-soft)]",
					style: {
						left: rubber.x,
						top: rubber.y,
						width: rubber.w,
						height: rubber.h
					}
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetLayer, { now: clock }),
			snap ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute rounded-2xl border-2 border-[var(--accent)] bg-[var(--accent-soft)]",
				style: {
					left: snap.x,
					top: snap.y,
					width: snap.w,
					height: snap.h,
					zIndex: 40
				}
			}) : null,
			windows.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WindowFrame, { win: w }, w.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dock, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StartMenu, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandPalette, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationCenter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WindowSwitcher, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissionControl, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenu, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspaceStrip, { onSwitch: hydrateWorkspace }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toasts, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOverlay, {}),
			boot.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "absolute bottom-24 left-1/2 z-[90] -translate-x-1/2 rounded-xl bg-danger-soft px-3 py-2 text-sm text-danger",
				children: "Trosmos could not load your workspace. Reload — if it keeps failing, sign out and back in."
			}) : null
		]
	});
}
function WorkspaceStrip({ onSwitch }) {
	const [list, setList] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		workspacesFn().then((w) => setList(w)).catch(() => setList([]));
	}, []);
	if (list.length < 2) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute bottom-4 left-3 z-40 hidden flex-col items-start gap-1.5 lg:flex",
		"aria-label": "Workspaces",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
			size: 12,
			className: "mb-0.5 text-faint",
			"aria-hidden": true
		}), list.map((w) => {
			const active = w.is_active === true || w.is_active === "t";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				title: w.name,
				"aria-label": `Switch to ${w.name}`,
				className: `h-1.5 rounded-full transition-all ${active ? "w-6 bg-[var(--accent)]" : "w-1.5 bg-surface-3 hover:bg-line-strong"}`,
				onClick: async () => {
					await switchWorkspaceFn({ data: { id: w.id } });
					await onSwitch(w.id);
					setList(await workspacesFn());
				}
			}, w.id);
		})]
	});
}
/** Bottom bar on phones: the five pinned apps plus the launcher. */
function MobileBar() {
	const mobile = useOs((s) => s.mobileApp);
	const dock = useOs((s) => s.dockApps);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Mobile dock",
		className: "glass-strong absolute bottom-0 left-0 right-0 z-[65] flex items-center justify-around rounded-none border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] pt-1.5 md:hidden",
		children: dock.slice(0, 5).map((id) => {
			const def = APP_BY_ID[id];
			if (!def) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: `flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 ${mobile === id ? "text-fg" : "text-muted"}`,
				onClick: () => useOs.getState().openApp(id),
				"aria-label": def.name,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
					id,
					icon: def.icon,
					size: 16
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[9px] leading-none",
					children: def.name.split(" ")[0]
				})]
			}, id);
		})
	});
}
export { DesktopShell as t };

//# sourceMappingURL=Desktop-B3YIMF-_.js.map