import { a as OS_VERSION, l as formatClock, u as formatLongDate } from "./core-HvINOM8n.js";
import { r as signIn, t as authClient } from "./client-B2vTl_6l.js";
import { a as GROK_PROVIDERS } from "./server-B77GFZTe.js";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, KeyRound, Loader2, ShieldCheck } from "lucide-react";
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
// src/os/Logo.tsx
/**
* The Trosmos mark — three nested orbits around a core, drawn in currentColor
* with the accent as the ring highlight. One SVG, no image asset.
*/
function TrosmosMark({ size = 18, className = "" }) {
	return /* @__PURE__ */ jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className,
		style: { color: "var(--accent)" },
		children: [
			/* @__PURE__ */ jsx("circle", {
				cx: "12",
				cy: "12",
				r: "2.4",
				fill: "currentColor"
			}),
			/* @__PURE__ */ jsx("ellipse", {
				cx: "12",
				cy: "12",
				rx: "9",
				ry: "4",
				stroke: "currentColor",
				strokeWidth: "1.1",
				opacity: "0.9",
				transform: "rotate(-28 12 12)"
			}),
			/* @__PURE__ */ jsx("ellipse", {
				cx: "12",
				cy: "12",
				rx: "9",
				ry: "4",
				stroke: "currentColor",
				strokeWidth: "1.1",
				opacity: "0.55",
				transform: "rotate(32 12 12)"
			}),
			/* @__PURE__ */ jsx("circle", {
				cx: "12",
				cy: "12",
				r: "10.6",
				stroke: "currentColor",
				strokeWidth: "0.8",
				opacity: "0.28"
			})
		]
	});
}
// src/os/Wallpaper.tsx
/**
* The desktop backdrop. `background` is a pure-CSS class from `styles.css`, so
* wallpapers inherit the active theme's tints and need no image requests.
* `--wp-dim` tunes the scrim per wallpaper so text stays readable.
*/
function Wallpaper({ id, dim, imageUrl }) {
	const def = wallpaperById(id);
	const scrim = typeof dim === "number" ? dim : def.dim;
	if (imageUrl) return /* @__PURE__ */ jsx("div", {
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0 bg-cover bg-center",
		style: {
			backgroundColor: "var(--bg-app)",
			backgroundImage: `url(${imageUrl})`
		},
		children: /* @__PURE__ */ jsx("div", {
			className: "absolute inset-0",
			style: { background: "rgba(0,0,0,0.28)" }
		})
	});
	return /* @__PURE__ */ jsx("div", {
		"aria-hidden": true,
		className: `pointer-events-none absolute inset-0 wallpaper wallpaper-${def.id}`,
		style: { ["--wp-dim"]: String(scrim) }
	});
}
// src/os/LockScreen.tsx
/**
* The front door.
*
* A full-bleed wallpaper, the live clock, and one glass panel: providers first,
* then email/password. Errors are inline and specific, the submit button shows
* real progress, and the whole screen inherits the active theme tokens so a user
* who picked Daylight sees a light sign-in page before they even sign in.
*/
function LockScreen({ title = "Trosmos OS" }) {
	const [mode, setMode] = useState("in");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [name, setName] = useState("");
	const [error, setError] = useState(null);
	const [busy, setBusy] = useState(false);
	const [now, setNow] = useState(null);
	useEffect(() => {
		setNow(/* @__PURE__ */ new Date());
		const id = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 15e3);
		return () => window.clearInterval(id);
	}, []);
	async function onEmail(e) {
		e.preventDefault();
		setBusy(true);
		setError(null);
		try {
			if (mode === "up") {
				const res = await authClient.signUp.email({
					email,
					password,
					name: name || email.split("@")[0]
				});
				if (res.error) throw new Error(res.error.message || "Could not create the account");
			} else {
				const res = await authClient.signIn.email({
					email,
					password
				});
				if (res.error) throw new Error(res.error.message || "That email and password did not match");
			}
			window.location.assign("/");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Sign-in failed");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ jsxs("main", {
		className: "relative grid min-h-screen place-items-center overflow-hidden px-4 py-10",
		children: [/* @__PURE__ */ jsx(Wallpaper, {
			id: "aurora",
			dim: .2
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative z-10 grid w-full max-w-4xl items-center gap-10 md:grid-cols-[1.1fr_1fr]",
			children: [/* @__PURE__ */ jsxs("section", {
				className: "hidden md:block",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2 text-muted",
						children: [/* @__PURE__ */ jsx(TrosmosMark, { size: 18 }), /* @__PURE__ */ jsx("span", {
							className: "font-display text-sm tracking-wide",
							children: title
						})]
					}),
					/* @__PURE__ */ jsxs("h1", {
						className: "mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight",
						children: [
							"Your workspace,",
							/* @__PURE__ */ jsx("br", {}),
							"in the browser."
						]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-sm text-sm leading-relaxed text-muted",
						children: "Files, notes, tasks, calendar, terminal and a gated AI copilot — all in one window manager that remembers exactly where you left off."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex items-baseline gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-display text-4xl font-semibold tabular-nums",
							children: now ? formatClock(now, "24h") : "--:--"
						}), /* @__PURE__ */ jsx("span", {
							className: "text-sm text-muted",
							children: now ? formatLongDate(now) : ""
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("section", {
				className: "glass-strong w-full rounded-3xl p-6 shadow-2xl sm:p-8",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "mb-6 flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							className: "grid size-11 place-items-center rounded-2xl border border-line bg-surface-1",
							children: /* @__PURE__ */ jsx(TrosmosMark, { size: 20 })
						}), /* @__PURE__ */ jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ jsx("h1", {
								className: "font-display text-xl leading-tight",
								children: title
							}), /* @__PURE__ */ jsxs("p", {
								className: "text-xs text-faint",
								children: [
									"Version ",
									OS_VERSION,
									" · sign in to continue"
								]
							})]
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "space-y-2",
						children: GROK_PROVIDERS.map((p) => /* @__PURE__ */ jsxs("button", {
							type: "button",
							disabled: busy,
							onClick: () => signIn(p.providerId, { callbackURL: "/" }),
							className: "flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface-1 px-4 py-2.5 text-sm transition-colors hover:bg-surface-2 disabled:opacity-60",
							children: ["Continue with ", p.label]
						}, p.providerId))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "my-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-faint",
						children: [
							/* @__PURE__ */ jsx("span", { className: "h-px flex-1 bg-[var(--border)]" }),
							"or use email",
							/* @__PURE__ */ jsx("span", { className: "h-px flex-1 bg-[var(--border)]" })
						]
					}),
					/* @__PURE__ */ jsxs("form", {
						className: "space-y-2.5",
						onSubmit: onEmail,
						children: [
							mode === "up" ? /* @__PURE__ */ jsxs("label", {
								className: "block",
								children: [/* @__PURE__ */ jsx("span", {
									className: "sr-only",
									children: "Display name"
								}), /* @__PURE__ */ jsx("input", {
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: "Display name",
									autoComplete: "name",
									className: "w-full rounded-xl border border-line bg-surface-1 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
								})]
							}) : null,
							/* @__PURE__ */ jsxs("label", {
								className: "block",
								children: [/* @__PURE__ */ jsx("span", {
									className: "sr-only",
									children: "Email"
								}), /* @__PURE__ */ jsx("input", {
									type: "email",
									required: true,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "Email",
									autoComplete: "email",
									className: "w-full rounded-xl border border-line bg-surface-1 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "block",
								children: [/* @__PURE__ */ jsx("span", {
									className: "sr-only",
									children: "Password"
								}), /* @__PURE__ */ jsx("input", {
									type: "password",
									required: true,
									minLength: 8,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									placeholder: "Password (8+ characters)",
									autoComplete: mode === "up" ? "new-password" : "current-password",
									className: "w-full rounded-xl border border-line bg-surface-1 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
								})]
							}),
							error ? /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "rounded-lg bg-danger-soft px-3 py-2 text-xs text-danger",
								children: error
							}) : null,
							/* @__PURE__ */ jsxs("button", {
								type: "submit",
								disabled: busy,
								className: "flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-95 disabled:opacity-70",
								children: [busy ? /* @__PURE__ */ jsx(Loader2, {
									size: 15,
									className: "animate-spin"
								}) : mode === "up" ? /* @__PURE__ */ jsx(ShieldCheck, { size: 15 }) : /* @__PURE__ */ jsx(KeyRound, { size: 15 }), busy ? "Working…" : mode === "up" ? "Create account" : "Sign in"]
							})
						]
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "mt-4 flex w-full items-center justify-center gap-1 text-xs text-muted hover:text-fg",
						onClick: () => {
							setError(null);
							setMode(mode === "in" ? "up" : "in");
						},
						children: [mode === "in" ? "New here? Create an account" : "Already have an account? Sign in", /* @__PURE__ */ jsx(ArrowRight, { size: 12 })]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-6 text-center text-[10px] leading-relaxed text-faint",
						children: "Sessions are per-account. Your files, notes and window layout are private to you."
					})
				]
			})]
		})]
	});
}
export { useCurrentUser as a, WALLPAPERS as i, Wallpaper as n, useCurrentUserState as o, TrosmosMark as r, LockScreen as t };
