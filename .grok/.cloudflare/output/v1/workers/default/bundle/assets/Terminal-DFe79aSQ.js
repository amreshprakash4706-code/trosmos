import { a as __toESM } from "./rolldown-runtime-8HltpAfk.js";
import { t as require_react } from "./react-B5eH_tO4.js";
import { M as decode, Ot as runShellFn } from "./api-BX-zDPjQ.js";
import { a as OS_VERSION } from "./core-Bo3BzTQ8.js";
import { t as BUILTINS } from "./terminal-CepDTyJ9.js";
import { n as useOs } from "./store-ClkXN1kM.js";
import { t as require_jsx_runtime } from "./jsx-runtime-bU5jbIfY.js";
// src/apps/Terminal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function TerminalApp() {
	const [cwd, setCwd] = (0, import_react.useState)(useOs.getState().cwd || "/Home");
	const [lines, setLines] = (0, import_react.useState)([{
		kind: "out",
		text: `Trosmos shell ${OS_VERSION} — type help. This is not a host OS shell.`
	}]);
	const [value, setValue] = (0, import_react.useState)("");
	const [hist, setHist] = (0, import_react.useState)([]);
	const [hidx, setHidx] = (0, import_react.useState)(-1);
	const scroller = (0, import_react.useRef)(null);
	const input = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
	}, [lines]);
	async function run(cmd) {
		const trimmed = cmd.trim();
		if (!trimmed) return;
		if (trimmed === "clear") {
			setLines([]);
			return;
		}
		setLines((l) => [...l, {
			kind: "in",
			text: `${cwd} % ${trimmed}`
		}]);
		setHist((h) => [trimmed, ...h].slice(0, 80));
		setHidx(-1);
		try {
			const out = decode(await runShellFn({ data: {
				command: trimmed,
				cwd
			} }));
			setCwd(out.cwd);
			if (out.stdout) setLines((l) => [...l, {
				kind: "out",
				text: out.stdout
			}]);
			if (out.stderr) setLines((l) => [...l, {
				kind: "err",
				text: out.stderr || ""
			}]);
			if (out.open?.appId) useOs.getState().openApp(out.open.appId, { path: out.open.path });
		} catch (e) {
			setLines((l) => [...l, {
				kind: "err",
				text: e instanceof Error ? e.message : "error"
			}]);
		}
	}
	function complete() {
		const parts = value.split(" ");
		const last = parts[parts.length - 1] || "";
		const hits = BUILTINS.filter((b) => b.startsWith(last));
		if (hits.length === 1) {
			parts[parts.length - 1] = hits[0];
			setValue(parts.join(" ") + " ");
		} else if (hits.length) setLines((l) => [...l, {
			kind: "out",
			text: hits.join("  ")
		}]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-[#07080c] font-mono text-[12.5px] text-emerald-100/90",
		onClick: () => input.current?.focus(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: scroller,
			className: "min-h-0 flex-1 overflow-auto p-3 space-y-1",
			role: "log",
			"aria-live": "polite",
			children: lines.map((ln, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: `whitespace-pre-wrap break-words ${ln.kind === "in" ? "text-accent-text" : ln.kind === "err" ? "text-danger" : "text-emerald-100/85"}`,
				children: ln.text
			}, i))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "flex items-center gap-2 border-t border-line px-3 py-2",
			onSubmit: (e) => {
				e.preventDefault();
				const v = value;
				setValue("");
				run(v);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "shrink-0 text-cyan-300",
				children: [cwd, " %"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: input,
				value,
				"aria-label": "Shell command",
				autoComplete: "off",
				spellCheck: false,
				onChange: (e) => setValue(e.target.value),
				onKeyDown: (e) => {
					if (e.key === "Tab") {
						e.preventDefault();
						complete();
					} else if (e.key === "ArrowUp") {
						e.preventDefault();
						const next = hist[hidx + 1];
						if (next != null) {
							setHidx(hidx + 1);
							setValue(next);
						}
					} else if (e.key === "ArrowDown") {
						e.preventDefault();
						const next = hist[hidx - 1] || "";
						setHidx(Math.max(-1, hidx - 1));
						setValue(next);
					}
				},
				className: "min-w-0 flex-1 bg-transparent outline-none"
			})]
		})]
	});
}
export { TerminalApp };

//# sourceMappingURL=Terminal-DFe79aSQ.js.map