import { Navigate } from "../_libs/@tanstack/react-router+[2...].mjs";
import { LockScreen, useCurrentUserState } from "./LockScreen-Cvngk0j-.mjs";
import { require_jsx_runtime } from "../_libs/react2.mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-mFP9Pp6V.js
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "aurora grid min-h-screen place-items-center text-muted",
		children: "Loading session…"
	});
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockScreen, { title: "Sign in to Trosmos" });
}
export { Login as component };
