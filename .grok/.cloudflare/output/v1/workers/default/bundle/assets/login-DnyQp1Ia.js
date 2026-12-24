import { t as Navigate } from "./useNavigate-DoqyaFP3.js";
import { i as useCurrentUserState } from "./wallpapers-Bo1IemmS.js";
import { t as LockScreen } from "./LockScreen-Dh6cxPws.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/routes/login.tsx?tsr-split=component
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

//# sourceMappingURL=login-DnyQp1Ia.js.map