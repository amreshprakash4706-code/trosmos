import "./errors-kkf-wnkX.js";
import { a as OS_VERSION, g as joinPath, v as normalizePath, y as parentPath } from "./core-Bo3BzTQ8.js";
import { i as parsePipeline, n as HELP, r as isBuiltin } from "./terminal-CepDTyJ9.js";
import { copyNode, createFile, createFolder, getNodeByPath, getStorageStats, getTree, listDirectory, moveNode, permanentlyDelete, readFile, renameNode, trashNode, writeFile } from "./vfs.server-GS5vnjiA.js";
import { createNote, createNotification, createTodo, drainJobs, enqueueJob, getProfile, getSettings, listInstalledApps, listJobs, listNotes, listTodos, unifiedSearch } from "./platform.server-Bcfq571S.js";
// src/lib/trosmos/shell.server.ts
function resolve(cwd, p) {
	if (!p || p === ".") return cwd;
	if (p === "..") return parentPath(cwd) || "/";
	if (p.startsWith("/")) return normalizePath(p);
	return joinPath(cwd, p);
}
function flagNumber(flags, keys, fallback) {
	for (const k of keys) {
		const v = flags[k];
		if (typeof v === "string" && Number.isFinite(Number(v))) return Number(v);
	}
	return fallback;
}
async function runShell(userId, input, cwdIn) {
	let cwd = normalizePath(cwdIn || "/Home");
	let line = input.trim();
	if (!line) return {
		cwd,
		stdout: ""
	};
	const extra = await import("./platform-extra.server-DgjZyaw1.js");
	try {
		await extra.pushShellHistory(userId, line, cwd);
	} catch {}
	if (!line.startsWith("alias ")) try {
		const aliases = await extra.listAliases(userId);
		const first = line.split(/\s+/)[0];
		const hit = aliases.find((a) => a.name === first);
		if (hit) line = hit.command + line.slice(first.length);
	} catch {}
	const pipe = parsePipeline(line);
	if (!pipe.commands.length) return {
		cwd,
		stdout: ""
	};
	let stdin = "";
	let last = {
		cwd,
		stdout: ""
	};
	for (let i = 0; i < pipe.commands.length; i++) {
		const cmd = pipe.commands[i];
		const isLast = i === pipe.commands.length - 1;
		last = await execOne(userId, cmd, cwd, stdin);
		cwd = last.cwd;
		if (cmd.redirect && isLast) {
			const target = resolve(cwd, cmd.redirect.path);
			const parent = parentPath(target) || "/Home";
			const name = target.slice(target.lastIndexOf("/") + 1);
			const existing = await getNodeByPath(userId, target);
			let content = last.stdout;
			if (cmd.redirect.mode === "append" && existing && !existing.isDir) {
				const cur = await readFile(userId, target);
				content = cur.content + (cur.content.endsWith("\n") ? "" : "\n") + last.stdout;
				await writeFile(userId, target, content);
			} else if (existing && !existing.isDir) await writeFile(userId, target, content);
			else await createFile(userId, parent, name, content);
			last = {
				...last,
				stdout: ""
			};
		}
		stdin = last.stdout;
	}
	return last;
}
async function execOne(userId, cmd, cwd, stdin) {
	const name = cmd.name;
	const p = cmd.positionals;
	const flags = cmd.flags;
	if (!name) return {
		cwd,
		stdout: ""
	};
	if (name === "help" || name === "man") {
		if (p[0]) return {
			cwd,
			stdout: HELP[p[0]] || `No help for ${p[0]}`
		};
		return {
			cwd,
			stdout: Object.values(HELP).join("\n") + "\n\nThis is the Trosmos shell, not a host OS shell."
		};
	}
	if (name === "echo") return {
		cwd,
		stdout: cmd.args.join(" ")
	};
	if (name === "pwd") return {
		cwd,
		stdout: cwd
	};
	if (name === "cd") {
		const dest = resolve(cwd, p[0] || "/Home");
		const node = await getNodeByPath(userId, dest);
		if (!node || !node.isDir) return {
			cwd,
			stdout: "",
			stderr: `cd: no such directory: ${dest}`
		};
		return {
			cwd: dest,
			stdout: ""
		};
	}
	if (name === "ls") {
		const dest = resolve(cwd, p[0]);
		const items = await listDirectory(userId, dest);
		if (flags.l) return {
			cwd,
			stdout: items.map((n) => `${n.isDir ? "d" : "-"} ${String(n.size).padStart(8)}  ${n.updatedAt}  ${n.name}`).join("\n")
		};
		return {
			cwd,
			stdout: items.map((n) => n.isDir ? n.name + "/" : n.name).join("  ")
		};
	}
	if (name === "cat") {
		if (stdin && !p[0]) return {
			cwd,
			stdout: stdin
		};
		if (!p[0]) return {
			cwd,
			stdout: "",
			stderr: "cat: path required"
		};
		const file = await readFile(userId, resolve(cwd, p[0]));
		if (file.encoding === "base64") return {
			cwd,
			stdout: "",
			stderr: "cat: binary file"
		};
		return {
			cwd,
			stdout: file.content
		};
	}
	if (name === "head" || name === "tail") {
		const nFlag = flagNumber(flags, ["n"], 10);
		const lines = (p[0] ? (await readFile(userId, resolve(cwd, p[0]))).content : stdin).split("\n");
		return {
			cwd,
			stdout: (name === "head" ? lines.slice(0, nFlag) : lines.slice(-nFlag)).join("\n")
		};
	}
	if (name === "wc") {
		const text = p[0] ? (await readFile(userId, resolve(cwd, p[0]))).content : stdin;
		return {
			cwd,
			stdout: `${text ? text.split("\n").length : 0} ${text.trim() ? text.trim().split(/\s+/).length : 0} ${new TextEncoder().encode(text).length}${p[0] ? " " + p[0] : ""}`
		};
	}
	if (name === "touch") {
		if (!p[0]) return {
			cwd,
			stdout: "",
			stderr: "touch: name required"
		};
		const dest = resolve(cwd, p[0]);
		if (await getNodeByPath(userId, dest)) return {
			cwd,
			stdout: ""
		};
		await createFile(userId, cwd, p[0], "");
		return {
			cwd,
			stdout: ""
		};
	}
	if (name === "mkdir") {
		if (!p[0]) return {
			cwd,
			stdout: "",
			stderr: "mkdir: name required"
		};
		await createFolder(userId, cwd, p[0]);
		return {
			cwd,
			stdout: ""
		};
	}
	if (name === "rm") {
		if (!p[0]) return {
			cwd,
			stdout: "",
			stderr: "rm: path required"
		};
		const dest = resolve(cwd, p[0]);
		if (flags.permanent) await permanentlyDelete(userId, dest);
		else await trashNode(userId, dest);
		return {
			cwd,
			stdout: ""
		};
	}
	if (name === "mv") {
		if (p.length < 2) return {
			cwd,
			stdout: "",
			stderr: "mv: src dest required"
		};
		const src = resolve(cwd, p[0]);
		const dest = resolve(cwd, p[1]);
		if ((await getNodeByPath(userId, dest))?.isDir) await moveNode(userId, src, dest);
		else {
			const parent = parentPath(dest) || cwd;
			const moved = await moveNode(userId, src, parent);
			if (moved.name !== dest.slice(dest.lastIndexOf("/") + 1)) await renameNode(userId, moved.path, dest.slice(dest.lastIndexOf("/") + 1));
		}
		return {
			cwd,
			stdout: ""
		};
	}
	if (name === "cp") {
		if (p.length < 2) return {
			cwd,
			stdout: "",
			stderr: "cp: src dest required"
		};
		const src = resolve(cwd, p[0]);
		const dest = resolve(cwd, p[1]);
		if ((await getNodeByPath(userId, dest))?.isDir) await copyNode(userId, src, dest);
		else await copyNode(userId, src, parentPath(dest) || cwd, dest.slice(dest.lastIndexOf("/") + 1));
		return {
			cwd,
			stdout: ""
		};
	}
	if (name === "stat") {
		const dest = resolve(cwd, p[0] || ".");
		const node = await getNodeByPath(userId, dest);
		if (!node) return {
			cwd,
			stdout: "",
			stderr: "stat: not found"
		};
		return {
			cwd,
			stdout: JSON.stringify(node, null, 2)
		};
	}
	if (name === "tree") {
		const dest = resolve(cwd, p[0]);
		return {
			cwd,
			stdout: (await getTree(userId, dest)).map((n) => {
				const rel = n.path === dest ? "." : n.path.slice(dest.length).replace(/^\//, "");
				const depth = rel === "." ? 0 : rel.split("/").length;
				return `${"  ".repeat(Math.max(0, depth - 1))}${n.isDir ? n.name + "/" : n.name}`;
			}).join("\n")
		};
	}
	if (name === "find") {
		const dest = resolve(cwd, p[1] ? p[0] : cwd);
		const q = p[1] || p[0] || "";
		const tree = await getTree(userId, dest);
		const needle = (q || "").toLowerCase();
		return {
			cwd,
			stdout: (needle ? tree.filter((h) => h.name.toLowerCase().includes(needle) || h.path.toLowerCase().includes(needle)) : tree).map((h) => h.path).join("\n")
		};
	}
	if (name === "grep") {
		const q = p[0];
		if (!q) return {
			cwd,
			stdout: "",
			stderr: "grep: query required"
		};
		if (p[1] || !stdin) {
			const dest = resolve(cwd, p[1] || cwd);
			const node = await getNodeByPath(userId, dest);
			if (node && !node.isDir) {
				const file = await readFile(userId, dest);
				if (file.encoding === "base64") return {
					cwd,
					stdout: "",
					stderr: "grep: binary file"
				};
				return {
					cwd,
					stdout: file.content.split("\n").map((l, i) => ({
						l,
						i
					})).filter((x) => x.l.toLowerCase().includes(q.toLowerCase())).map((x) => `${dest}:${x.i + 1}:${x.l}`).join("\n")
				};
			}
			const tree = await getTree(userId, dest);
			const out = [];
			for (const n of tree) {
				if (n.isDir) continue;
				try {
					const file = await readFile(userId, n.path);
					if (file.encoding === "base64") continue;
					file.content.split("\n").forEach((line, i) => {
						if (line.toLowerCase().includes(q.toLowerCase())) out.push(`${n.path}:${i + 1}:${line}`);
					});
				} catch {}
			}
			return {
				cwd,
				stdout: out.join("\n")
			};
		}
		return {
			cwd,
			stdout: stdin.split("\n").filter((l) => l.toLowerCase().includes(q.toLowerCase())).join("\n")
		};
	}
	if (name === "whoami") {
		const profile = await getProfile(userId);
		return {
			cwd,
			stdout: profile?.display_name || profile?.username || userId
		};
	}
	if (name === "date") return {
		cwd,
		stdout: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (name === "uname" || name === "version") return {
		cwd,
		stdout: `Trosmos OS ${OS_VERSION}`
	};
	if (name === "df" || name === "du") {
		const stats = await getStorageStats(userId);
		return {
			cwd,
			stdout: `used ${stats.used} / ${stats.limit} bytes · ${stats.files} files`
		};
	}
	if (name === "apps") return {
		cwd,
		stdout: (await listInstalledApps(userId)).map((a) => `${a.enabled ? "on " : "off"}  ${a.id}\t${a.name}`).join("\n")
	};
	if (name === "open") {
		if (!p[0]) return {
			cwd,
			stdout: "",
			stderr: "open: app or path required"
		};
		const target = p[0];
		if (target.includes("/") || target.includes(".")) return {
			cwd,
			stdout: `open ${resolve(cwd, target)}`,
			open: {
				appId: "files",
				path: resolve(cwd, target)
			}
		};
		return {
			cwd,
			stdout: `launch ${target}`,
			open: { appId: target }
		};
	}
	if (name === "notes") {
		if (p[0] === "new") return {
			cwd,
			stdout: `created ${(await createNote(userId, { title: p.slice(1).join(" ") || "Untitled" })).title}`
		};
		return {
			cwd,
			stdout: (await listNotes(userId)).map((n) => n.title).join("\n")
		};
	}
	if (name === "tasks") {
		if (p[0] === "add") return {
			cwd,
			stdout: `created ${(await createTodo(userId, { title: p.slice(1).join(" ") || "Task" })).title}`
		};
		return {
			cwd,
			stdout: (await listTodos(userId)).map((t) => `[${t.status}] ${t.title}`).join("\n")
		};
	}
	if (name === "search") return {
		cwd,
		stdout: (await unifiedSearch(userId, p.join(" "))).results.map((r) => `${r.kind}\t${r.title}\t${r.subtitle || ""}`).join("\n")
	};
	if (name === "jobs") {
		await drainJobs(userId);
		return {
			cwd,
			stdout: (await listJobs(userId)).map((j) => `${j.status}\t${Math.round((j.progress || 0) * 100)}%\t${j.title}`).join("\n")
		};
	}
	if (name === "settings") {
		const s = await getSettings(userId);
		return {
			cwd,
			stdout: JSON.stringify(s, null, 2)
		};
	}
	if (name === "notify") {
		await createNotification(userId, {
			title: p.join(" ") || "Notice",
			category: "shell"
		});
		return {
			cwd,
			stdout: "ok"
		};
	}
	if (name === "export") return {
		cwd,
		stdout: `queued ${(await enqueueJob(userId, {
			type: "export_backup",
			title: "Export backup"
		})).id}`
	};
	if (name === "ai") return {
		cwd,
		stdout: "",
		stderr: "Use the Trosmos AI app for model conversations. The shell does not spend AI quota on its own."
	};
	if (name === "history") {
		const rows = await (await import("./platform-extra.server-DgjZyaw1.js")).listShellHistory(userId);
		return {
			cwd,
			stdout: rows.map((r, i) => `${rows.length - i}  ${r.command}`).join("\n")
		};
	}
	if (name === "alias") {
		const extra = await import("./platform-extra.server-DgjZyaw1.js");
		if (!p[0]) return {
			cwd,
			stdout: (await extra.listAliases(userId)).map((a) => `${a.name}='${a.command}'`).join("\n")
		};
		const spec = p.join(" ");
		const eq = spec.indexOf("=");
		if (eq > 0) {
			await extra.setAlias(userId, spec.slice(0, eq), spec.slice(eq + 1).replace(/^['"]|['"]$/g, ""));
			return {
				cwd,
				stdout: "ok"
			};
		}
		return {
			cwd,
			stdout: "",
			stderr: "alias: use name=command"
		};
	}
	if (name === "unalias") {
		const extra = await import("./platform-extra.server-DgjZyaw1.js");
		if (!p[0]) return {
			cwd,
			stdout: "",
			stderr: "unalias: name required"
		};
		await extra.deleteAlias(userId, p[0]);
		return {
			cwd,
			stdout: "ok"
		};
	}
	if (name === "zip") {
		if (!p.length) return {
			cwd,
			stdout: "",
			stderr: "zip: path required"
		};
		const paths = p.map((x) => resolve(cwd, x));
		return {
			cwd,
			stdout: `queued ${(await enqueueJob(userId, {
				type: "zip_create",
				title: `ZIP ${paths.length} item(s)`,
				payload: {
					paths,
					dest: cwd,
					name: "archive.zip"
				}
			})).id}`
		};
	}
	if (name === "unzip") {
		if (!p[0]) return {
			cwd,
			stdout: "",
			stderr: "unzip: archive path required"
		};
		const dest = p[1] ? resolve(cwd, p[1]) : cwd;
		return {
			cwd,
			stdout: `queued ${(await enqueueJob(userId, {
				type: "zip_extract",
				title: `Extract ${p[0]}`,
				payload: {
					path: resolve(cwd, p[0]),
					dest
				}
			})).id}`
		};
	}
	if (name === "clear") return {
		cwd,
		stdout: ""
	};
	if (!isBuiltin(name)) return {
		cwd,
		stdout: "",
		stderr: `${name}: command not found. Try help.`
	};
	return {
		cwd,
		stdout: "",
		stderr: `${name}: not implemented`
	};
}
export { runShell };

//# sourceMappingURL=shell.server-CwCYWCM5.js.map