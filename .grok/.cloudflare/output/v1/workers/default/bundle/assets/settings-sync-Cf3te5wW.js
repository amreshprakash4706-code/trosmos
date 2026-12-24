import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
import { Ft as setSettingsFn } from "./api-BX-zDPjQ.js";
import { n as useOs } from "./store-ClkXN1kM.js";
import { t as createLucideIcon } from "./createLucideIcon-iY68JYms.js";
import { i as signOut } from "./client-t-yuIf0W.js";
import { n as hasGateSessionMarker } from "./gate-session-marker-BwVvR2A7.js";
import { r as useCurrentUser } from "./wallpapers-Bo1IemmS.js";
// node_modules/lucide-react/dist/esm/icons/check.mjs
var __iconData = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
__iconData.node;
var Check = createLucideIcon(__iconData);
// src/lib/auth/gates.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-surface-3",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
// src/lib/trosmos/pin.ts
/**
* Session PIN — a convenience lock, not a cryptographic boundary.
*
* Trosmos runs in your browser; the session cookie is the real credential. The
* PIN stops a shoulder-surfer on an unlocked laptop, so it is stored as a salted
* SHA-256 hex digest and never kept in plaintext. That is deliberately cheap:
* a 6-digit PIN has ~20 bits of entropy and could be brute-forced offline, which
* is fine for its purpose and stated here so nobody mistakes it for encryption.
*/
var SALT = "trosmos-session-pin-v1";
async function hashPin(pin) {
	const data = new TextEncoder().encode(`${SALT}:${pin}`);
	const digest = await crypto.subtle.digest("SHA-256", data);
	return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function verifyPin(pin, expected) {
	if (!expected) return true;
	const got = await hashPin(pin);
	if (got.length !== expected.length) return false;
	let diff = 0;
	for (let i = 0; i < got.length; i += 1) diff |= got.charCodeAt(i) ^ expected.charCodeAt(i);
	return diff === 0;
}
function isValidPin(pin) {
	return /^\d{4,8}$/.test(pin);
}
// src/os/settings-sync.ts
/**
* One write path for settings.
*
* Every surface (Settings, the menu bar, the command palette, extensions) calls
* `patchSettings`, which repaints the OS immediately and coalesces the network
* write, so rapid slider drags cost one request instead of thirty. The server
* response is authoritative and replaces the optimistic value.
*/
var pending = {};
var timer = null;
var inflight = false;
async function flush() {
	if (inflight) return;
	const patch = pending;
	pending = {};
	if (Object.keys(patch).length === 0) return;
	inflight = true;
	try {
		const saved = await setSettingsFn({ data: patch });
		if (saved && typeof saved === "object") useOs.getState().setSettings(saved);
	} catch (err) {
		pending = {
			...patch,
			...pending
		};
		if (typeof console !== "undefined") console.warn("Trosmos: settings not saved yet", err);
		timer = setTimeout(() => void flush(), 4e3);
	} finally {
		inflight = false;
	}
}
function patchSettings(patch, opts = {}) {
	const next = {
		...useOs.getState().settings,
		...patch
	};
	useOs.getState().setSettings(next);
	pending = {
		...pending,
		...patch
	};
	if (timer) clearTimeout(timer);
	if (opts.immediate) flush();
	else timer = setTimeout(() => void flush(), 350);
}
if (typeof window !== "undefined") window.trosmosSettings = patchSettings;
export { UserButton as a, verifyPin as i, hashPin as n, Check as o, isValidPin as r, patchSettings as t };

//# sourceMappingURL=settings-sync-Cf3te5wW.js.map