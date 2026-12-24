import { t as authClient } from "./client-t-yuIf0W.js";
// src/lib/auth/use-current-user.ts
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	const { data, isPending } = authClient.useSession();
	const user = data?.user;
	return {
		user: user ? {
			id: user.id,
			displayName: user.name ?? null,
			primaryEmail: user.email ?? null,
			profileImageUrl: user.image ?? null,
			isDevFallback: false
		} : null,
		isPending
	};
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
// src/lib/theme/wallpapers.ts
var WALLPAPERS = [
	{
		id: "aurora",
		name: "Aurora",
		note: "Slow-moving northern light",
		animated: true,
		dim: .18
	},
	{
		id: "nebula",
		name: "Nebula",
		note: "Deep-space gas clouds",
		animated: false,
		dim: .16
	},
	{
		id: "dusk",
		name: "Dusk",
		note: "Sunset horizon",
		animated: false,
		dim: .14
	},
	{
		id: "void",
		name: "Void",
		note: "Near-black, almost plain",
		animated: false,
		dim: .06
	},
	{
		id: "deep-field",
		name: "Deep Field",
		note: "Starfield over black",
		animated: true,
		dim: .12
	},
	{
		id: "mesh",
		name: "Soft Mesh",
		note: "Amorphous pastel blobs",
		animated: true,
		dim: .1
	},
	{
		id: "grid",
		name: "Grid",
		note: "Perspective floor grid",
		animated: false,
		dim: .2
	},
	{
		id: "waves",
		name: "Waves",
		note: "Layered flowing bands",
		animated: true,
		dim: .12
	},
	{
		id: "bokeh",
		name: "Bokeh",
		note: "Out-of-focus highlights",
		animated: false,
		dim: .1
	},
	{
		id: "prism",
		name: "Prism",
		note: "Refracted colour bands",
		animated: false,
		dim: .16
	},
	{
		id: "dune",
		name: "Dune",
		note: "Banded desert strata",
		animated: false,
		dim: .12
	},
	{
		id: "horizon",
		name: "Horizon",
		note: "Glow at the edge of the world",
		animated: true,
		dim: .14
	},
	{
		id: "circuit",
		name: "Circuit",
		note: "Fine technical lattice",
		animated: false,
		dim: .18
	},
	{
		id: "paper",
		name: "Paper",
		note: "Aged fibre for light themes",
		animated: false,
		dim: .02
	}
];
WALLPAPERS.map((w) => w.id);
function wallpaperById(id) {
	return WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0];
}
export { useCurrentUserState as i, wallpaperById as n, useCurrentUser as r, WALLPAPERS as t };

//# sourceMappingURL=wallpapers-Bo1IemmS.js.map