import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { a as UserButton, n as hashPin, o as Check, r as isValidPin, t as patchSettings } from "./settings-sync-Cf3te5wW.js";
import { n as Download, t as Upload } from "./upload-qpuwlKEp.js";
import { t as createLucideIcon } from "./createLucideIcon-iY68JYms.js";
import { t as Trash } from "./trash-CZR3E1XD.js";
import { r as useCurrentUser, t as WALLPAPERS } from "./wallpapers-Bo1IemmS.js";
import { t as authClient } from "./client-t-yuIf0W.js";
import { Et as revokeSessionFn, Ht as updateMemoryFn, I as deleteMemoryFn, Lt as statsFn, M as decode, N as deleteAccountFn, Nt as sessionsFn, W as exportBackupFn, Wt as updateProfileFn, X as getSettingsFn, Z as importBackupFn, pt as memoriesFn, r as addMemoryFn, v as clearSearchHistoryFn, vt as pendingMutationsFn } from "./api-BX-zDPjQ.js";
import { a as OS_VERSION, c as formatBytes, t as DEFAULT_SETTINGS } from "./core-Bo3BzTQ8.js";
import { n as groupedShortcuts, t as formatShortcut } from "./shortcuts-Bllp6yHh.js";
import { c as THEME_BY_ID, n as MONO_FONTS, o as themeContrastReport, s as THEMES, t as FONT_PAIRS } from "./theme-Di6D1FZe.js";
import { n as useOs } from "./store-ClkXN1kM.js";
import { i as errMsg, n as GhostBtn } from "./ui-DfrYH4Ob.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// node_modules/lucide-react/dist/esm/icons/monitor.mjs
var __iconData$3 = {
	name: "monitor",
	size: 24,
	node: [
		["rect", {
			width: "20",
			height: "14",
			x: "2",
			y: "3",
			rx: "2",
			key: "48i651"
		}],
		["line", {
			x1: "8",
			x2: "16",
			y1: "21",
			y2: "21",
			key: "1svkeh"
		}],
		["line", {
			x1: "12",
			x2: "12",
			y1: "17",
			y2: "21",
			key: "vw1qmm"
		}]
	]
};
__iconData$3.node;
var Monitor = createLucideIcon(__iconData$3);
// node_modules/lucide-react/dist/esm/icons/moon.mjs
var __iconData$2 = {
	name: "moon",
	size: 24,
	node: [["path", {
		d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
		key: "kfwtm"
	}]]
};
__iconData$2.node;
var Moon = createLucideIcon(__iconData$2);
// node_modules/lucide-react/dist/esm/icons/palette.mjs
var __iconData$1 = {
	name: "palette",
	size: 24,
	node: [
		["path", {
			d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
			key: "e79jfc"
		}],
		["circle", {
			cx: "13.5",
			cy: "6.5",
			r: ".5",
			fill: "currentColor",
			key: "1okk4w"
		}],
		["circle", {
			cx: "17.5",
			cy: "10.5",
			r: ".5",
			fill: "currentColor",
			key: "f64h9f"
		}],
		["circle", {
			cx: "6.5",
			cy: "12.5",
			r: ".5",
			fill: "currentColor",
			key: "qy21gx"
		}],
		["circle", {
			cx: "8.5",
			cy: "7.5",
			r: ".5",
			fill: "currentColor",
			key: "fotxhn"
		}]
	]
};
__iconData$1.node;
var Palette = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/sun.mjs
var __iconData = {
	name: "sun",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "4",
			key: "4exip2"
		}],
		["path", {
			d: "M12 2v2",
			key: "tus03m"
		}],
		["path", {
			d: "M12 20v2",
			key: "1lh1kg"
		}],
		["path", {
			d: "m4.93 4.93 1.41 1.41",
			key: "149t6j"
		}],
		["path", {
			d: "m17.66 17.66 1.41 1.41",
			key: "ptbguv"
		}],
		["path", {
			d: "M2 12h2",
			key: "1t8f8n"
		}],
		["path", {
			d: "M20 12h2",
			key: "1q8mjw"
		}],
		["path", {
			d: "m6.34 17.66-1.41 1.41",
			key: "1m8zz5"
		}],
		["path", {
			d: "m19.07 4.93-1.41 1.41",
			key: "1shlcs"
		}]
	]
};
__iconData.node;
var Sun = createLucideIcon(__iconData);
// src/apps/Settings.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var ACCENTS = [
	"#3B82F6",
	"#06B6D4",
	"#14B8A6",
	"#10B981",
	"#84CC16",
	"#EAB308",
	"#F59E0B",
	"#F97316",
	"#EF4444",
	"#EC4899",
	"#A855F7",
	"#6366F1",
	"#64748B",
	"#E2E8F0"
];
var NAV = [
	{
		group: "Personalise",
		items: [
			"Appearance",
			"Wallpaper",
			"Desktop"
		]
	},
	{
		group: "System",
		items: [
			"Notifications",
			"Security",
			"Accessibility"
		]
	},
	{
		group: "Data",
		items: ["Storage", "Privacy"]
	},
	{
		group: "Account",
		items: ["Account", "Sessions"]
	},
	{
		group: "Trosmos",
		items: ["AI", "About"]
	}
];
function SettingsApp() {
	const user = useCurrentUser();
	const [tab, setTab] = (0, import_react.useState)("Appearance");
	const [prefs, setPrefs] = (0, import_react.useState)(DEFAULT_SETTINGS);
	const [display, setDisplay] = (0, import_react.useState)(user?.displayName || "");
	const [tz, setTz] = (0, import_react.useState)(Intl.DateTimeFormat().resolvedOptions().timeZone);
	const [status, setStatus] = (0, import_react.useState)(null);
	const [mems, setMems] = (0, import_react.useState)([]);
	const [memDraft, setMemDraft] = (0, import_react.useState)("");
	const [editMem, setEditMem] = (0, import_react.useState)({});
	const [sessions, setSessions] = (0, import_react.useState)([]);
	const [quota, setQuota] = (0, import_react.useState)(null);
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		getSettingsFn().then((s) => {
			const next = decode(s);
			setPrefs(next);
			useOs.getState().setSettings(next);
		});
		memoriesFn().then((m) => setMems(decode(m, [])));
		sessionsFn().then((s) => setSessions(decode(s, [])));
		statsFn().then((s) => {
			const q = decode(s);
			setQuota({
				used: q.used,
				limit: q.limit,
				files: q.files
			});
		});
		pendingMutationsFn().then((rows) => setPending(decode(rows, []))).catch(() => setPending([]));
	}, []);
	async function save(patch) {
		setPrefs((prev) => ({
			...prev,
			...patch
		}));
		patchSettings(patch);
	}
	const grouped = groupedShortcuts();
	const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "w-44 shrink-0 overflow-auto border-r border-line p-2 text-sm",
			children: NAV.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "px-2 pb-1 pt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-faint",
					children: section.group
				}), section.items.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab(n),
					"aria-current": tab === n ? "page" : void 0,
					className: `block w-full rounded-lg px-2 py-1.5 text-left transition-colors ${tab === n ? "bg-[var(--accent-soft)] text-fg" : "text-muted hover:bg-surface-1 hover:text-fg"}`,
					children: n
				}, n))]
			}, section.group))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1 space-y-5 overflow-auto p-5",
			children: [
				status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-lg bg-success-soft px-3 py-1.5 text-xs text-success",
					role: "status",
					children: status
				}) : null,
				tab === "Appearance" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppearancePanel, {
					prefs,
					save
				}) : null,
				tab === "Wallpaper" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WallpaperPanel, {
					prefs,
					save
				}) : null,
				tab === "Desktop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: "Desktop",
						hint: "How windows, the dock and desktop icons behave."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Windows",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Snap windows to edges and corners",
								checked: prefs.snapWindows,
								onChange: (v) => void save({ snapWindows: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Dim inactive windows",
								checked: prefs.dimInactive,
								onChange: (v) => void save({ dimInactive: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								label: "Window style",
								value: prefs.windowStyle,
								options: [{
									value: "glass",
									label: "Glass"
								}, {
									value: "solid",
									label: "Solid"
								}],
								onChange: (v) => void save({ windowStyle: v })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Dock & launcher",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Dock magnification",
								checked: prefs.dockMagnify,
								onChange: (v) => void save({ dockMagnify: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Compact dock",
								checked: prefs.compactDock,
								onChange: (v) => void save({ compactDock: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								label: "Dock position",
								value: prefs.dockPosition,
								options: [{
									value: "bottom",
									label: "Bottom"
								}, {
									value: "left",
									label: "Left rail"
								}],
								onChange: (v) => void save({ dockPosition: v })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Desktop icons & widgets",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Show desktop icons",
								checked: prefs.showDesktopIcons,
								onChange: (v) => void save({ showDesktopIcons: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Show widgets",
								checked: prefs.showWidgets,
								onChange: (v) => void save({ showWidgets: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5 pl-1 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										label: "Clock",
										checked: prefs.widgetClock,
										onChange: (v) => void save({ widgetClock: v }),
										compact: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										label: "Agenda",
										checked: prefs.widgetAgenda,
										onChange: (v) => void save({ widgetAgenda: v }),
										compact: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										label: "Tasks",
										checked: prefs.widgetTasks,
										onChange: (v) => void save({ widgetTasks: v }),
										compact: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										label: "Quick note",
										checked: prefs.widgetNotes,
										onChange: (v) => void save({ widgetNotes: v }),
										compact: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										label: "System",
										checked: prefs.widgetSystem,
										onChange: (v) => void save({ widgetSystem: v }),
										compact: true
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Desktop grid spacing",
								value: prefs.desktopGrid,
								min: 64,
								max: 140,
								step: 4,
								suffix: "px",
								onChange: (v) => void save({ desktopGrid: v })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Clock & calendar",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Clock format",
							value: prefs.clockFormat,
							options: [{
								value: "24h",
								label: "24-hour"
							}, {
								value: "12h",
								label: "12-hour"
							}],
							onChange: (v) => void save({ clockFormat: v })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Week starts on",
							value: String(prefs.calendarFirstDay),
							options: [{
								value: "0",
								label: "Sunday"
							}, {
								value: "1",
								label: "Monday"
							}],
							onChange: (v) => void save({ calendarFirstDay: Number(v) })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "Small screens",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "One window at a time on phones",
							checked: prefs.mobileSingleWindow,
							onChange: (v) => void save({ mobileSingleWindow: v })
						})
					})
				] }) : null,
				tab === "Notifications" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: "Notifications",
						hint: "Reminders, task due dates and background jobs."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Delivery",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "In-OS notifications",
								checked: prefs.notificationsEnabled,
								onChange: (v) => void save({ notificationsEnabled: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Desktop notifications (asks permission)",
								checked: prefs.browserNotifications,
								onChange: async (v) => {
									if (v && "Notification" in window) await save({ browserNotifications: await Notification.requestPermission() === "granted" });
									else await save({ browserNotifications: false });
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Do not disturb",
								checked: prefs.doNotDisturb,
								onChange: (v) => void save({ doNotDisturb: v })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Quiet hours",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Mute alerts during quiet hours",
							checked: prefs.quietHoursEnabled,
							onChange: (v) => void save({ quietHoursEnabled: v })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2",
								children: ["From", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "time",
									value: prefs.quietFrom,
									onChange: (e) => void save({ quietFrom: e.target.value }),
									className: "rounded-lg border border-line bg-surface-1 px-2 py-1"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2",
								children: ["To", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "time",
									value: prefs.quietTo,
									onChange: (e) => void save({ quietTo: e.target.value }),
									className: "rounded-lg border border-line bg-surface-1 px-2 py-1"
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Sound",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Interface sounds",
							checked: prefs.soundEnabled,
							onChange: (v) => void save({ soundEnabled: v })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
							label: "Volume",
							value: Math.round(prefs.soundVolume * 100),
							min: 0,
							max: 100,
							step: 5,
							suffix: "%",
							onChange: (v) => void save({ soundVolume: v / 100 })
						})]
					})
				] }) : null,
				tab === "Security" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecurityPanel, {
					prefs,
					save,
					setStatus
				}) : null,
				tab === "Accessibility" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: "Accessibility",
						hint: "Trosmos respects your system settings and adds its own controls."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Vision & motion",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Reduce motion",
								checked: prefs.reduceMotion,
								onChange: (v) => void save({ reduceMotion: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "High contrast",
								checked: prefs.highContrast,
								onChange: (v) => void save({ highContrast: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Larger click targets",
								checked: prefs.largePointer,
								onChange: (v) => void save({ largePointer: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Text size",
								value: Math.round(prefs.textScale * 100),
								min: 85,
								max: 140,
								step: 5,
								suffix: "%",
								onChange: (v) => void save({ textScale: v / 100 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "Motion presets live in Appearance. The high-contrast themes in the theme gallery target WCAG AAA."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "Shortcut map",
						children: Object.entries(grouped).map(([group, list]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 text-[10px] font-medium uppercase tracking-widest text-faint",
								children: group
							}), list.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between py-0.5 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
									className: "text-muted",
									children: formatShortcut(s.keys, isMac)
								})]
							}, s.id))]
						}, group))
					})
				] }) : null,
				tab === "Privacy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: "Privacy",
						hint: "Your data is scoped to your account. Nothing is shared unless you create a link."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-xl text-sm leading-relaxed text-muted",
						children: "Files, notes, tasks and AI conversations belong to the signed-in account. Other accounts cannot read them. Read-only share links are the only way out, and you can revoke them at any time from the app that created them."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Search",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Store search history on this account",
							checked: prefs.privacyStoreSearch,
							onChange: (v) => void save({ privacyStoreSearch: v })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							onClick: async () => {
								await clearSearchHistoryFn();
								setStatus("Search history cleared");
							},
							children: "Clear search history"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "AI memories",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "flex gap-2",
								onSubmit: async (e) => {
									e.preventDefault();
									if (!memDraft.trim()) return;
									await addMemoryFn({ data: { content: memDraft } });
									setMemDraft("");
									setMems(await memoriesFn());
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: memDraft,
									onChange: (e) => setMemDraft(e.target.value),
									placeholder: "Something Trosmos AI should remember…",
									className: "min-w-0 flex-1 rounded-xl border border-line bg-surface-1 px-3 py-2 text-sm"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
									type: "submit",
									children: "Add"
								})]
							}),
							!mems.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "No stored memories."
							}) : null,
							mems.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 rounded-xl bg-surface-1 p-2 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: editMem[m.id] ?? m.content,
										onChange: (e) => setEditMem((s) => ({
											...s,
											[m.id]: e.target.value
										})),
										className: "min-h-16 min-w-0 flex-1 resize-none bg-transparent outline-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
										onClick: async () => {
											await updateMemoryFn({ data: {
												id: m.id,
												content: editMem[m.id] ?? m.content
											} });
											setMems(await memoriesFn());
										},
										children: "Save"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
										danger: true,
										onClick: async () => {
											await deleteMemoryFn({ data: { id: m.id } });
											setMems(await memoriesFn());
										},
										children: "Delete"
									})
								]
							}, m.id))
						]
					})
				] }) : null,
				tab === "Account" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: "Account",
						hint: user?.primaryEmail ?? ""
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Profile",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: ["Display name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: display,
									onChange: (e) => setDisplay(e.target.value),
									className: "mt-1 w-full max-w-sm rounded-xl border border-line bg-surface-1 px-3 py-2"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: ["Timezone", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: tz,
									onChange: (e) => setTz(e.target.value),
									className: "mt-1 w-full max-w-sm rounded-xl border border-line bg-surface-1 px-3 py-2"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
								onClick: async () => {
									await updateProfileFn({ data: {
										displayName: display,
										timezone: tz
									} });
									setStatus("Profile saved");
								},
								children: "Save profile"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Delete account",
						tone: "danger",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Permanently deletes this Trosmos account and all private data. Type DELETE to confirm."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: confirmDelete,
								onChange: (e) => setConfirmDelete(e.target.value),
								placeholder: "DELETE",
								className: "w-full max-w-sm rounded-xl border border-line bg-surface-1 px-3 py-2 text-sm"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
								danger: true,
								onClick: async () => {
									await deleteAccountFn({ data: { confirm: confirmDelete } });
									await authClient.signOut();
									window.location.assign("/");
								},
								children: "Delete account"
							})
						]
					})
				] }) : null,
				tab === "Sessions" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: "Sessions",
						hint: "Revoking a session signs that device out immediately."
					}),
					!sessions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "No session rows available in this environment."
					}) : null,
					sessions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 rounded-xl bg-surface-1 p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "truncate",
								children: [s.current ? "This device · " : "", s.userAgent || s.id]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-faint",
								children: [
									new Date(s.createdAt).toLocaleString(),
									" · expires ",
									new Date(s.expiresAt).toLocaleString(),
									s.ipAddress ? ` · ${s.ipAddress}` : ""
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							danger: true,
							onClick: async () => {
								await revokeSessionFn({ data: { id: s.id } });
								setSessions(await sessionsFn());
							},
							children: "Revoke"
						})]
					}, s.id))
				] }) : null,
				tab === "Storage" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: "Storage",
						hint: "Files, versions and backups."
					}),
					quota ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Usage",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1 text-sm text-muted",
							children: [
								formatBytes(quota.used),
								" of ",
								formatBytes(quota.limit),
								" · ",
								quota.files,
								" files"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 max-w-sm overflow-hidden rounded-full bg-surface-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-[var(--accent)]",
								style: { width: `${Math.min(100, Math.round(quota.used / Math.max(1, quota.limit) * 100))}%` }
							})
						})]
					}) : null,
					pending.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Queued mutations",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "Server-side pending mutations for this account (offline replay leftovers)."
						}), pending.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-faint",
							children: [
								p.op,
								" · ",
								p.status,
								p.error ? ` · ${p.error}` : ""
							]
						}, i))]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Backup",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Export a JSON archive of your files, notes, tasks, events and settings. Import restores into this account only."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
								onClick: async () => {
									const data = await exportBackupFn();
									const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
									const url = URL.createObjectURL(blob);
									const a = document.createElement("a");
									a.href = url;
									a.download = `trosmos-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
									a.click();
									URL.revokeObjectURL(url);
									setStatus("Backup downloaded");
								},
								children: "Export backup"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "cursor-pointer rounded-lg border border-line px-2.5 py-1.5 text-sm hover:bg-surface-2",
								children: ["Import…", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: "application/json",
									className: "hidden",
									onChange: async (e) => {
										const f = e.target.files?.[0];
										if (!f) return;
										try {
											const backup = JSON.parse(await f.text());
											await importBackupFn({ data: {
												backup,
												overwrite: false
											} });
											setStatus("Import complete");
										} catch (err) {
											setStatus(errMsg(err));
										}
									}
								})]
							})]
						})]
					})
				] }) : null,
				tab === "AI" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: "Trosmos AI",
						hint: "Grok, on the server, with explicit confirmation before anything changes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-xl text-sm leading-relaxed text-muted",
						children: "The copilot can search your files, read notes and propose changes. Every mutating tool waits for your confirmation, and actions are scoped to the signed-in account. Chat is request/response (not token streaming) so a tool confirmation can run against a complete reply."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Safety",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Confirm file and data changes",
							checked: prefs.aiConfirmMutations,
							onChange: (v) => void save({ aiConfirmMutations: v })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "Memories you save in Privacy are available to the copilot on this account only."
						})]
					})
				] }) : null,
				tab === "About" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						title: `Trosmos OS ${OS_VERSION}`,
						hint: "An AI-native operating environment for the web."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "What's new in 6.0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1.5 text-sm",
							children: [
								"Twelve full themes plus light, high-contrast and custom palettes — the whole OS repaints, including terminal and syntax colours.",
								"A new appearance engine: accent, density, radius, blur, text size, fonts and motion are all live.",
								"Fourteen procedural wallpapers that follow the theme and freeze under reduce-motion.",
								"Desktop widgets for clock, agenda, tasks, quick notes and system health — all real data.",
								"Mission Control, a window switcher and a keyboard-first command palette.",
								"Session lock with an optional PIN and automatic idle lock.",
								"Rebuilt Settings, a lighter shell and a much smaller first load."
							].map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									size: 14,
									className: "mt-0.5 shrink-0 text-success"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: line
								})]
							}, line))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "Details",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid grid-cols-[9rem_1fr] gap-y-1 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Version"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-mono-ui",
									children: OS_VERSION
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Engine"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "TanStack Start · React 19 · Vite 8" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Shell"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Trosmos shell (sandboxed, not a host shell)" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Files"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Postgres-backed VFS with versions and trash" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "AI"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Grok via the server, confirmation-gated" })
							]
						})
					})
				] }) : null
			]
		})]
	});
}
function AppearancePanel({ prefs, save }) {
	const [customOpen, setCustomOpen] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const report = (0, import_react.useMemo)(() => themeContrastReport(prefs), [prefs]);
	const activeId = prefs.theme;
	const removeCustom = (id) => {
		save({
			customThemes: prefs.customThemes.filter((c) => c.id !== id),
			...activeId === `custom:${id}` ? { theme: "midnight" } : {}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
			title: "Appearance",
			hint: "Every theme repaints windows, menus, terminal, syntax and charts together."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Theme",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeCard, {
							id: "auto",
							name: "Automatic",
							note: "Follows your system, or your schedule",
							swatches: [
								"#0e1016",
								"#171b23",
								"#3b82f6"
							],
							fg: "#f2f5fb",
							scheme: "auto",
							active: activeId === "auto",
							onClick: () => void save({ theme: "auto" })
						}),
						THEMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeCard, {
							id: t.id,
							name: t.name,
							note: t.note,
							swatches: [
								t.bg,
								t.canvas,
								t.accent
							],
							fg: t.fg,
							scheme: t.colorScheme,
							active: activeId === t.id,
							onClick: () => void save({ theme: t.id })
						}, t.id)),
						prefs.customThemes.map((c) => {
							const base = THEME_BY_ID[c.base] ?? THEMES[0];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeCard, {
								id: `custom:${c.id}`,
								name: c.name || "Custom",
								note: `Based on ${base.name}`,
								swatches: [
									base.bg,
									base.canvas,
									c.accent
								],
								fg: base.fg,
								scheme: base.colorScheme,
								active: activeId === `custom:${c.id}`,
								onClick: () => void save({ theme: `custom:${c.id}` }),
								onRemove: () => removeCustom(c.id)
							}, c.id);
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 pt-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							onClick: () => setCustomOpen((v) => !v),
							children: customOpen ? "Close builder" : "Build a custom theme"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GhostBtn, {
							onClick: () => fileRef.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
								size: 12,
								className: "mr-1 inline"
							}), " Import themes"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GhostBtn, {
							onClick: () => {
								const blob = new Blob([JSON.stringify({ themes: prefs.customThemes }, null, 2)], { type: "application/json" });
								const url = URL.createObjectURL(blob);
								const a = document.createElement("a");
								a.href = url;
								a.download = "trosmos-themes.json";
								a.click();
								URL.revokeObjectURL(url);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								size: 12,
								className: "mr-1 inline"
							}), " Export themes"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileRef,
							type: "file",
							accept: "application/json",
							className: "hidden",
							onChange: async (e) => {
								const f = e.target.files?.[0];
								if (!f) return;
								try {
									const incoming = (JSON.parse(await f.text()).themes ?? []).filter((t) => t && t.id && t.name);
									if (!incoming.length) return;
									await save({ customThemes: [...prefs.customThemes.filter((c) => !incoming.some((i) => i.id === c.id)), ...incoming] });
								} catch {}
							}
						})
					]
				}),
				customOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomThemeBuilder, {
					prefs,
					save,
					onDone: () => setCustomOpen(false)
				}) : null
			]
		}),
		activeId === "auto" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Automatic theme",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
					label: "Switch on a schedule",
					checked: prefs.themeScheduleEnabled,
					onChange: (v) => void save({ themeScheduleEnabled: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSelect, {
							label: "Daylight theme",
							value: prefs.autoThemeLight,
							onChange: (v) => void save({ autoThemeLight: v })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSelect, {
							label: "Night theme",
							value: prefs.autoThemeDark,
							onChange: (v) => void save({ autoThemeDark: v })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: ["Light at", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "time",
								value: prefs.themeLightAt,
								onChange: (e) => void save({ themeLightAt: e.target.value }),
								className: "rounded-lg border border-line bg-surface-1 px-2 py-1"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: ["Dark at", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "time",
								value: prefs.themeDarkAt,
								onChange: (e) => void save({ themeDarkAt: e.target.value }),
								className: "rounded-lg border border-line bg-surface-1 px-2 py-1"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "With no schedule, Automatic follows your operating system's light/dark preference."
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Accent",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-1.5",
				children: [ACCENTS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": `Accent ${c}`,
					"aria-pressed": prefs.accentColor.toLowerCase() === c.toLowerCase(),
					onClick: () => void save({ accentColor: c }),
					className: `size-7 rounded-full border border-line-strong transition-transform hover:scale-110 ${prefs.accentColor.toLowerCase() === c.toLowerCase() ? "ring-2 ring-[var(--fg)] ring-offset-2 ring-offset-[var(--bg-canvas)]" : ""}`,
					style: { background: c }
				}, c)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "ml-1 flex items-center gap-2 text-xs text-muted",
					children: ["Custom", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "color",
						value: prefs.accentColor,
						onChange: (e) => void save({ accentColor: e.target.value }),
						className: "size-7 cursor-pointer rounded border border-line bg-transparent"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: "Text on the accent is chosen automatically to stay legible; the app never relies on a fixed white label."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Layout & type",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Density",
					value: prefs.density,
					options: [
						{
							value: "compact",
							label: "Compact"
						},
						{
							value: "comfortable",
							label: "Comfortable"
						},
						{
							value: "spacious",
							label: "Spacious"
						}
					],
					onChange: (v) => void save({ density: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Corner radius",
					value: prefs.radius,
					min: 0,
					max: 28,
					step: 1,
					suffix: "px",
					onChange: (v) => void save({ radius: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Glass blur",
					value: prefs.blur,
					min: 0,
					max: 48,
					step: 2,
					suffix: "px",
					onChange: (v) => void save({ blur: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Text size",
					value: Math.round(prefs.textScale * 100),
					min: 85,
					max: 140,
					step: 5,
					suffix: "%",
					onChange: (v) => void save({ textScale: v / 100 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						label: "Interface font",
						value: prefs.fontPair,
						options: FONT_PAIRS.map((f) => ({
							value: f.id,
							label: f.name
						})),
						onChange: (v) => void save({ fontPair: v })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						label: "Code font",
						value: prefs.monoFont,
						options: MONO_FONTS.map((f) => ({
							value: f.id,
							label: f.name
						})),
						onChange: (v) => void save({ monoFont: v })
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Motion",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Speed",
					value: prefs.motion,
					options: [
						{
							value: "full",
							label: "Full"
						},
						{
							value: "snappy",
							label: "Snappy"
						},
						{
							value: "none",
							label: "Off"
						}
					],
					onChange: (v) => void save({ motion: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
					label: "Animate wallpapers",
					checked: prefs.animatedWallpaper,
					onChange: (v) => void save({ animatedWallpaper: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
					label: "Reduce motion everywhere",
					checked: prefs.reduceMotion,
					onChange: (v) => void save({ reduceMotion: v })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Contrast report",
			hint: "Checked live against the theme you are using.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-md space-y-1",
				children: report.rows.map((row) => {
					const pass = row.ratio + .001 >= row.required;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `grid size-4 place-items-center rounded-full ${pass ? "bg-success-soft text-success" : "bg-danger-soft text-danger"}`,
								children: pass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 10 }) : "!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1 text-muted",
								children: row.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-ui tabular-nums",
								children: [row.ratio.toFixed(2), ":1"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "w-16 text-right text-faint",
								children: [row.required, ":1"]
							})
						]
					}, row.label);
				})
			})
		})
	] });
}
function ThemeCard({ name, note, swatches, fg, scheme, active, onClick, onRemove }) {
	const Icon = scheme === "light" ? Sun : scheme === "dark" ? Moon : Monitor;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `group relative overflow-hidden rounded-xl border text-left transition-colors ${active ? "border-[var(--accent)] ring-1 ring-[var(--accent)]" : "border-line hover:border-line-strong"}`,
		style: {
			background: swatches[0],
			color: fg
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick,
			"aria-pressed": active,
			className: "block w-full text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-14 items-end gap-1 p-2",
				style: { background: swatches[0] },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-6 flex-1 rounded",
						style: { background: swatches[1] }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-6 w-3 rounded",
						style: { background: swatches[2] }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-6 w-1.5 rounded opacity-80",
						style: { background: fg }
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-2 py-1.5",
				style: { background: swatches[1] },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 text-xs font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						size: 11,
						className: "opacity-60"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: name
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "line-clamp-2 text-[10px] leading-tight opacity-70",
					children: note
				})]
			})]
		}), onRemove ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": `Delete ${name}`,
			className: "absolute right-1 top-1 rounded bg-[var(--scrim)] p-1 text-danger opacity-0 transition-opacity group-hover:opacity-100",
			onClick: onRemove,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { size: 11 })
		}) : null]
	});
}
function CustomThemeBuilder({ prefs, save, onDone }) {
	const [name, setName] = (0, import_react.useState)("My theme");
	const [base, setBase] = (0, import_react.useState)(prefs.theme.startsWith("custom:") ? "midnight" : prefs.theme === "auto" ? "midnight" : prefs.theme);
	const [accent, setAccent] = (0, import_react.useState)(prefs.accentColor);
	const [tint, setTint] = (0, import_react.useState)(.4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-line bg-surface-1 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "text-sm font-medium",
				children: "Custom theme"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs text-muted",
				children: "Pick a base palette and an accent; Trosmos derives the full scale and keeps every pair above its contrast target."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs text-muted",
						children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (e) => setName(e.target.value),
							className: "mt-1 w-full rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm text-fg"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs text-muted",
						children: ["Based on", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: base,
							onChange: (e) => setBase(e.target.value),
							className: "mt-1 w-full rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm text-fg",
							children: THEMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: t.id,
								children: t.name
							}, t.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-xs text-muted",
						children: ["Accent", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "color",
							value: accent,
							onChange: (e) => setAccent(e.target.value),
							className: "size-8 rounded border border-line"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs text-muted",
						children: ["Tint strength", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 100,
							value: Math.round(tint * 100),
							onChange: (e) => setTint(Number(e.target.value) / 100),
							className: "mt-2 w-full accent-[var(--accent)]"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: onDone,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
					onClick: async () => {
						const id = `t${Date.now().toString(36)}`;
						const theme = {
							id,
							name: name.trim() || "Custom",
							base,
							accent,
							tintStrength: tint,
							radius: prefs.radius,
							blur: prefs.blur,
							density: prefs.density
						};
						await save({
							customThemes: [...prefs.customThemes, theme],
							theme: `custom:${id}`,
							accentColor: accent
						});
						onDone();
					},
					children: "Save theme"
				})]
			})
		]
	});
}
function ThemeSelect({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			value,
			onChange: (e) => onChange(e.target.value),
			className: "mt-1 w-full rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm",
			children: THEMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: t.id,
				children: t.name
			}, t.id))
		})]
	});
}
function WallpaperPanel({ prefs, save }) {
	const override = useOs((s) => s.wallpaperOverride);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
			title: "Wallpaper",
			hint: "Procedural, theme-aware and animation-capable — no image downloads."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Per workspace",
			children: override ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "rounded-lg bg-warning-soft px-3 py-1.5 text-xs text-warning",
				children: ["This workspace has its own wallpaper. Picking one below updates your global default.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ml-2 underline",
					onClick: () => useOs.getState().setWallpaperOverride(null),
					children: "Use global"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: "This workspace follows your global wallpaper."
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Gallery",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",
					children: WALLPAPERS.map((w) => {
						const active = prefs.wallpaper === w.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": active,
							onClick: () => {
								save({ wallpaper: w.id });
								useOs.getState().setWallpaperOverride(null);
							},
							className: `overflow-hidden rounded-xl border text-left transition-colors ${active ? "border-[var(--accent)] ring-1 ring-[var(--accent)]" : "border-line hover:border-line-strong"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: `wallpaper wallpaper-${w.id} block h-20 w-full`,
								style: { ["--wp-dim"]: "0.05" }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block px-2 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 text-xs font-medium",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, {
											size: 10,
											className: "text-faint"
										}),
										w.name,
										w.animated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto text-[9px] uppercase tracking-wide text-faint",
											children: "live"
										}) : null
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-[10px] text-faint",
									children: w.note
								})]
							})]
						}, w.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Wallpaper dimming",
					value: Math.round((prefs.wallpaperDim ?? .18) * 100),
					min: 0,
					max: 70,
					step: 2,
					suffix: "%",
					onChange: (v) => void save({ wallpaperDim: v / 100 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
					label: "Animate live wallpapers",
					checked: prefs.animatedWallpaper,
					onChange: (v) => void save({ animatedWallpaper: v })
				})
			]
		})
	] });
}
function SecurityPanel({ prefs, save, setStatus }) {
	const [pin, setPin] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
			title: "Security",
			hint: "A session PIN stops a passer-by — the signed-in account is the real credential."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Session PIN",
			children: [
				prefs.lockPinHash ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-success",
					children: "A PIN is set. Locking the session requires it."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "No PIN yet. Add 4–8 digits to require one when you return."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs text-muted",
							children: ["New PIN", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: pin,
								onChange: (e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8)),
								inputMode: "numeric",
								placeholder: "4–8 digits",
								className: "mt-1 w-32 rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm tracking-widest text-fg"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs text-muted",
							children: ["Confirm", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: confirm,
								onChange: (e) => setConfirm(e.target.value.replace(/\D/g, "").slice(0, 8)),
								inputMode: "numeric",
								placeholder: "repeat",
								className: "mt-1 w-32 rounded-lg border border-line bg-surface-1 px-2 py-1.5 text-sm tracking-widest text-fg"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							onClick: async () => {
								setError(null);
								if (!isValidPin(pin)) return setError("Use 4 to 8 digits.");
								if (pin !== confirm) return setError("The two PINs do not match.");
								await save({ lockPinHash: await hashPin(pin) });
								setPin("");
								setConfirm("");
								setStatus("Session PIN updated");
							},
							children: "Save PIN"
						}),
						prefs.lockPinHash ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
							danger: true,
							onClick: async () => {
								await save({ lockPinHash: null });
								setStatus("PIN removed");
							},
							children: "Remove PIN"
						}) : null
					]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] leading-relaxed text-faint",
					children: "The PIN is stored as a salted SHA-256 digest, never in plaintext. It is a convenience lock for an unattended screen, not disk encryption."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Automatic lock",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
				label: "Lock after inactivity",
				value: String(prefs.autoLockMinutes),
				options: [
					{
						value: "0",
						label: "Never"
					},
					{
						value: "1",
						label: "1 minute"
					},
					{
						value: "5",
						label: "5 minutes"
					},
					{
						value: "15",
						label: "15 minutes"
					},
					{
						value: "30",
						label: "30 minutes"
					},
					{
						value: "60",
						label: "1 hour"
					}
				],
				onChange: (v) => void save({ autoLockMinutes: Number(v) })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostBtn, {
				onClick: () => useOs.getState().setLocked(true),
				children: "Lock now"
			})]
		})
	] });
}
function Heading({ title, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "font-display text-xl",
		children: title
	}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-0.5 max-w-xl text-xs text-muted",
		children: hint
	}) : null] });
}
function Section({ title, hint, tone, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `rounded-2xl border p-4 ${tone === "danger" ? "border-[var(--danger)]" : "border-line"} bg-[var(--bg-canvas)]/40`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-medium",
				children: title
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs text-faint",
				children: hint
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2.5",
				children
			})
		]
	});
}
function Toggle({ label, checked, onChange, compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: `flex cursor-pointer items-center justify-between gap-3 ${compact ? "text-xs" : "text-sm"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "min-w-0",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			role: "switch",
			"aria-checked": checked,
			"aria-label": label,
			onClick: () => onChange(!checked),
			className: `relative h-5 w-9 shrink-0 rounded-full transition-colors ${checked ? "bg-[var(--accent)]" : "bg-surface-3"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-[18px]" : "translate-x-0.5"}` })
		})]
	});
}
function Choice({ label, value, options, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center justify-between gap-2 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-1",
			children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": value === o.value,
				onClick: () => onChange(o.value),
				className: `rounded-lg px-2.5 py-1 text-xs transition-colors ${value === o.value ? "bg-[var(--accent)] text-[var(--accent-fg)]" : "bg-surface-1 text-muted hover:bg-surface-2 hover:text-fg"}`,
				children: o.label
			}, o.value))
		})]
	});
}
function Slider({ label, value, min, max, step, suffix, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center gap-3 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex-1 text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "range",
				min,
				max,
				step,
				value,
				onChange: (e) => onChange(Number(e.target.value)),
				className: "w-40 accent-[var(--accent)]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "w-12 text-right text-xs tabular-nums text-faint",
				children: [value, suffix ?? ""]
			})
		]
	});
}
export { SettingsApp };

//# sourceMappingURL=Settings-Cw41dx3H.js.map