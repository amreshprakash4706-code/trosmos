import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { t as createLucideIcon } from "./createLucideIcon-iY68JYms.js";
import { r as signIn, t as authClient } from "./client-t-yuIf0W.js";
import { a as OS_VERSION, l as formatClock, u as formatLongDate } from "./core-Bo3BzTQ8.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
import { t as GROK_PROVIDERS } from "./providers-D474t88t.js";
import { n as wallpaperById } from "./wallpapers-Bo1IemmS.js";
// node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
var __iconData$3 = {
	name: "arrow-right",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "m12 5 7 7-7 7",
		key: "xquz4c"
	}]]
};
__iconData$3.node;
var ArrowRight = createLucideIcon(__iconData$3);
// node_modules/lucide-react/dist/esm/icons/key-round.mjs
var __iconData$2 = {
	name: "key-round",
	size: 24,
	node: [["path", {
		d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
		key: "1s6t7t"
	}], ["circle", {
		cx: "16.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "w0ekpg"
	}]]
};
__iconData$2.node;
var KeyRound = createLucideIcon(__iconData$2);
// node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
var __iconData$1 = {
	name: "loader-circle",
	size: 24,
	node: [["path", {
		d: "M21 12a9 9 0 1 1-6.219-8.56",
		key: "13zald"
	}]],
	aliases: ["loader-2"]
};
__iconData$1.node;
var LoaderCircle = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/shield-check.mjs
var __iconData = {
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
};
__iconData.node;
var ShieldCheck = createLucideIcon(__iconData);
// src/os/Logo.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* The Trosmos mark — three nested orbits around a core, drawn in currentColor
* with the accent as the ring highlight. One SVG, no image asset.
*/
function TrosmosMark({ size = 18, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className,
		style: { color: "var(--accent)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "2.4",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "12",
				cy: "12",
				rx: "9",
				ry: "4",
				stroke: "currentColor",
				strokeWidth: "1.1",
				opacity: "0.9",
				transform: "rotate(-28 12 12)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "12",
				cy: "12",
				rx: "9",
				ry: "4",
				stroke: "currentColor",
				strokeWidth: "1.1",
				opacity: "0.55",
				transform: "rotate(32 12 12)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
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
	if (imageUrl) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0 bg-cover bg-center",
		style: {
			backgroundColor: "var(--bg-app)",
			backgroundImage: `url(${imageUrl})`
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0",
			style: { background: "rgba(0,0,0,0.28)" }
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
	const [mode, setMode] = (0, import_react.useState)("in");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [now, setNow] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative grid min-h-screen place-items-center overflow-hidden px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallpaper, {
			id: "aurora",
			dim: .2
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 grid w-full max-w-4xl items-center gap-10 md:grid-cols-[1.1fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "hidden md:block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrosmosMark, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-sm tracking-wide",
							children: title
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight",
						children: [
							"Your workspace,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"in the browser."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-sm text-sm leading-relaxed text-muted",
						children: "Files, notes, tasks, calendar, terminal and a gated AI copilot — all in one window manager that remembers exactly where you left off."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex items-baseline gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-4xl font-semibold tabular-nums",
							children: now ? formatClock(now, "24h") : "--:--"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: now ? formatLongDate(now) : ""
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass-strong w-full rounded-3xl p-6 shadow-2xl sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-11 place-items-center rounded-2xl border border-line bg-surface-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrosmosMark, { size: 20 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-xl leading-tight",
								children: title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-faint",
								children: [
									"Version ",
									OS_VERSION,
									" · sign in to continue"
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: GROK_PROVIDERS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busy,
							onClick: () => signIn(p.providerId, { callbackURL: "/" }),
							className: "flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface-1 px-4 py-2.5 text-sm transition-colors hover:bg-surface-2 disabled:opacity-60",
							children: ["Continue with ", p.label]
						}, p.providerId))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "my-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-faint",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-[var(--border)]" }),
							"or use email",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-[var(--border)]" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-2.5",
						onSubmit: onEmail,
						children: [
							mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Display name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: "Display name",
									autoComplete: "name",
									className: "w-full rounded-xl border border-line bg-surface-1 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									required: true,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "Email",
									autoComplete: "email",
									className: "w-full rounded-xl border border-line bg-surface-1 px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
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
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "rounded-lg bg-danger-soft px-3 py-2 text-xs text-danger",
								children: error
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: busy,
								className: "flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-95 disabled:opacity-70",
								children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									size: 15,
									className: "animate-spin"
								}) : mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { size: 15 }), busy ? "Working…" : mode === "up" ? "Create account" : "Sign in"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "mt-4 flex w-full items-center justify-center gap-1 text-xs text-muted hover:text-fg",
						onClick: () => {
							setError(null);
							setMode(mode === "in" ? "up" : "in");
						},
						children: [mode === "in" ? "New here? Create an account" : "Already have an account? Sign in", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-center text-[10px] leading-relaxed text-faint",
						children: "Sessions are per-account. Your files, notes and window layout are private to you."
					})
				]
			})]
		})]
	});
}
export { Wallpaper as n, TrosmosMark as r, LockScreen as t };

//# sourceMappingURL=LockScreen-Dh6cxPws.js.map