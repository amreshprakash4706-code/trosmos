import { Navigate } from "@tanstack/react-router";
import { o as useCurrentUserState, t as LockScreen } from "./LockScreen-ByhDl-1v.js";
import { jsx } from "react/jsx-runtime";
// src/routes/login.tsx?tsr-split=component
function Login() {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ jsx("div", {
		className: "aurora grid min-h-screen place-items-center text-muted",
		children: "Loading session…"
	});
	if (user) return /* @__PURE__ */ jsx(Navigate, { to: "/" });
	return /* @__PURE__ */ jsx(LockScreen, { title: "Sign in to Trosmos" });
}
export { Login as component };
