import { r as getSql } from "./db-CKlq0bnm.js";
import { T as uid, a as OS_VERSION, d as fromJson, w as toJson } from "./core-Bo3BzTQ8.js";
import { n as fail } from "./errors-kkf-wnkX.js";
import { copyNode, createFile, createFolder, getStorageStats, getTree, listDirectory, moveNode, readFile, renameNode, restoreNode, searchFiles, trashNode, writeFile } from "./vfs.server-GS5vnjiA.js";
import { SCOPES, addMemory, assertCapability, audit, createEvent, createNote, createNotification, createTodo, enqueueJob, getSettings, listNotes, listTodos, listWorkspaces, unifiedSearch, updateTodo } from "./platform.server-Bcfq571S.js";
// src/lib/trosmos/ai.server.ts
var TOOLS = [
	{
		name: "list_directory",
		description: "List files and folders in a VFS directory",
		capability: SCOPES.VFS_READ,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: { path: {
				type: "string",
				description: "Directory path, default /Home"
			} }
		}
	},
	{
		name: "read_file",
		description: "Read a text file from the VFS",
		capability: SCOPES.VFS_READ,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: { path: { type: "string" } },
			required: ["path"]
		}
	},
	{
		name: "create_file",
		description: "Create a new file",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				parent: { type: "string" },
				name: { type: "string" },
				content: { type: "string" }
			},
			required: ["name"]
		}
	},
	{
		name: "create_folder",
		description: "Create a folder",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				parent: { type: "string" },
				name: { type: "string" }
			},
			required: ["name"]
		}
	},
	{
		name: "write_file",
		description: "Overwrite a file's contents",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				path: { type: "string" },
				content: { type: "string" }
			},
			required: ["path"]
		}
	},
	{
		name: "search_files",
		description: "Search the VFS by name, path, or text content",
		capability: SCOPES.VFS_READ,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: { query: { type: "string" } },
			required: ["query"]
		}
	},
	{
		name: "trash_file",
		description: "Move a file or folder to Trash",
		capability: SCOPES.VFS_DELETE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: { path: { type: "string" } },
			required: ["path"]
		}
	},
	{
		name: "restore_file",
		description: "Restore an item from Trash",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: { path: { type: "string" } },
			required: ["path"]
		}
	},
	{
		name: "rename_file",
		description: "Rename a file or folder",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				path: { type: "string" },
				name: { type: "string" }
			},
			required: ["path", "name"]
		}
	},
	{
		name: "move_file",
		description: "Move a file or folder into another directory",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				path: { type: "string" },
				destination: { type: "string" }
			},
			required: ["path", "destination"]
		}
	},
	{
		name: "copy_file",
		description: "Copy a file or folder",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				path: { type: "string" },
				destination: { type: "string" },
				name: { type: "string" }
			},
			required: ["path", "destination"]
		}
	},
	{
		name: "inspect_folder",
		description: "Summarize a folder (counts and bytes)",
		capability: SCOPES.VFS_READ,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: { path: { type: "string" } }
		}
	},
	{
		name: "get_storage_stats",
		description: "Get VFS storage usage for this user",
		capability: SCOPES.VFS_READ,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {}
		}
	},
	{
		name: "get_system_info",
		description: "Trosmos version and AI availability",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {}
		}
	},
	{
		name: "list_notes",
		description: "List workspace notes",
		capability: SCOPES.VFS_READ,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {}
		}
	},
	{
		name: "create_note",
		description: "Create a note",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				title: { type: "string" },
				content: { type: "string" }
			},
			required: ["title"]
		}
	},
	{
		name: "list_todos",
		description: "List tasks",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {}
		}
	},
	{
		name: "create_todo",
		description: "Create a task",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				title: { type: "string" },
				priority: { type: "string" },
				dueAt: { type: "string" }
			},
			required: ["title"]
		}
	},
	{
		name: "update_todo",
		description: "Update a task status or fields",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				id: { type: "string" },
				status: { type: "string" },
				title: { type: "string" }
			},
			required: ["id"]
		}
	},
	{
		name: "search_os",
		description: "Unified search across files, notes, tasks, apps",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: { query: { type: "string" } },
			required: ["query"]
		}
	},
	{
		name: "list_workspaces",
		description: "List the user's workspaces",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {}
		}
	},
	{
		name: "list_events",
		description: "List calendar events in an ISO date range",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {
				from: {
					type: "string",
					description: "ISO start"
				},
				to: {
					type: "string",
					description: "ISO end"
				}
			}
		}
	},
	{
		name: "create_event",
		description: "Create a calendar event",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				title: { type: "string" },
				startsAt: { type: "string" },
				endsAt: { type: "string" },
				location: { type: "string" }
			},
			required: ["title", "startsAt"]
		}
	},
	{
		name: "notify_user",
		description: "Create a Trosmos notification",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				title: { type: "string" },
				body: { type: "string" }
			},
			required: ["title"]
		}
	},
	{
		name: "remember",
		description: "Store an explicit memory the user asked to keep",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: { content: { type: "string" } },
			required: ["content"]
		}
	},
	{
		name: "filter_tasks",
		description: "Filter tasks by status, priority, tag, or due window",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {
				status: { type: "string" },
				priority: { type: "string" },
				tag: { type: "string" },
				due: {
					type: "string",
					description: "overdue | today | upcoming | none"
				}
			}
		}
	},
	{
		name: "batch_trash",
		description: "Move several files to Trash",
		capability: SCOPES.VFS_DELETE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: { paths: {
				type: "string",
				description: "JSON array of paths"
			} },
			required: ["paths"]
		}
	},
	{
		name: "batch_move",
		description: "Move several files into a destination folder",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				paths: {
					type: "string",
					description: "JSON array of paths"
				},
				destination: { type: "string" }
			},
			required: ["paths", "destination"]
		}
	},
	{
		name: "list_tags",
		description: "List file tags",
		capability: SCOPES.VFS_READ,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {}
		}
	},
	{
		name: "batch_copy",
		description: "Copy several files into a destination folder",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				paths: {
					type: "string",
					description: "JSON array of paths"
				},
				destination: { type: "string" }
			},
			required: ["paths", "destination"]
		}
	},
	{
		name: "batch_tag",
		description: "Apply tags to several files",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				paths: {
					type: "string",
					description: "JSON array of paths"
				},
				tags: {
					type: "string",
					description: "Comma-separated tags"
				}
			},
			required: ["paths", "tags"]
		}
	},
	{
		name: "calendar_range",
		description: "List calendar events in a range, expanding recurrences",
		capability: SCOPES.AI_TOOL,
		requiresConfirmation: false,
		mutating: false,
		parameters: {
			type: "object",
			properties: {
				from: {
					type: "string",
					description: "ISO start"
				},
				to: {
					type: "string",
					description: "ISO end"
				}
			}
		}
	},
	{
		name: "zip_files",
		description: "Create a ZIP archive of several VFS paths as a background job",
		capability: SCOPES.VFS_WRITE,
		requiresConfirmation: true,
		mutating: true,
		parameters: {
			type: "object",
			properties: {
				paths: {
					type: "string",
					description: "JSON array of paths"
				},
				dest: { type: "string" },
				name: { type: "string" }
			},
			required: ["paths"]
		}
	}
];
var TOOL_BY_NAME = Object.fromEntries(TOOLS.map((t) => [t.name, t]));
function openaiTools() {
	return TOOLS.map((t) => ({
		type: "function",
		function: {
			name: t.name,
			description: t.description,
			parameters: t.parameters
		}
	}));
}
async function executeTool(userId, toolName, args, opts = {}) {
	const tool = TOOL_BY_NAME[toolName];
	if (!tool) fail(400, `Unknown tool: ${toolName}`);
	await assertCapability(userId, tool.capability, typeof args.path === "string" ? args.path : "/");
	const settings = await getSettings(userId);
	if (tool.requiresConfirmation && settings.aiConfirmMutations && !opts.confirmed) {
		const sql = await getSql();
		const id = uid("inv");
		await sql.query(`insert into ai_tool_invocations
        (id, user_id, conversation_id, tool_name, args_json, status, requires_confirmation, created_at)
       values ($1,$2,$3,$4,$5,'pending',true,now())`, [
			id,
			userId,
			opts.conversationId || null,
			toolName,
			toJson(args)
		]);
		return {
			status: "pending_confirmation",
			invocationId: id,
			tool: toolName,
			args,
			summary: describeTool(toolName, args)
		};
	}
	const result = await runTool(userId, toolName, args);
	await (await getSql()).query(`insert into ai_tool_invocations
      (id, user_id, conversation_id, tool_name, args_json, result_json, status, requires_confirmation, created_at, executed_at)
     values ($1,$2,$3,$4,$5,$6,'executed',$7,now(),now())`, [
		uid("inv"),
		userId,
		opts.conversationId || null,
		toolName,
		toJson(args),
		toJson(result),
		tool.requiresConfirmation
	]);
	await audit(userId, `ai.tool.${toolName}`, "tool", toolName, { args });
	return {
		status: "executed",
		tool: toolName,
		result
	};
}
function describeTool(name, args) {
	if (name === "create_file") return `Create file ${args.name} in ${args.parent || "/Home/Documents"}`;
	if (name === "write_file") return `Overwrite ${args.path}`;
	if (name === "trash_file") return `Move ${args.path} to Trash`;
	if (name === "create_folder") return `Create folder ${args.name}`;
	if (name === "create_note") return `Create note “${args.title}”`;
	if (name === "create_todo") return `Create task “${args.title}”`;
	return `${name} ${JSON.stringify(args).slice(0, 120)}`;
}
async function runTool(userId, name, args) {
	switch (name) {
		case "list_directory": return listDirectory(userId, String(args.path || "/Home"));
		case "read_file": {
			const file = await readFile(userId, String(args.path));
			const content = file.encoding === "base64" ? "[binary content omitted]" : file.content.slice(0, 2e4);
			return {
				path: file.path,
				size: file.size,
				content
			};
		}
		case "create_file": return createFile(userId, String(args.parent || "/Home/Documents"), String(args.name), String(args.content || ""));
		case "create_folder": return createFolder(userId, String(args.parent || "/Home"), String(args.name));
		case "write_file": return writeFile(userId, String(args.path), String(args.content || ""));
		case "search_files": return searchFiles(userId, String(args.query || ""));
		case "trash_file": return trashNode(userId, String(args.path));
		case "restore_file": return restoreNode(userId, String(args.path));
		case "rename_file": return renameNode(userId, String(args.path), String(args.name));
		case "move_file": return moveNode(userId, String(args.path), String(args.destination));
		case "copy_file": return copyNode(userId, String(args.path), String(args.destination), args.name ? String(args.name) : null);
		case "inspect_folder": {
			const path = String(args.path || "/Home");
			const tree = await getTree(userId, path);
			return {
				path,
				nodes: tree.length,
				files: tree.filter((n) => !n.isDir).length,
				folders: tree.filter((n) => n.isDir).length
			};
		}
		case "get_storage_stats": return getStorageStats(userId);
		case "get_system_info": return {
			name: "Trosmos OS",
			version: OS_VERSION,
			aiEnabled: Boolean(process.env.GEMINI_API_KEY),
			model: await resolveAiModel(userId)
		};
		case "list_notes": return listNotes(userId);
		case "create_note": return createNote(userId, {
			title: String(args.title || args.name || "Untitled"),
			content: String(args.content || "")
		});
		case "list_todos": return listTodos(userId);
		case "create_todo": return createTodo(userId, {
			title: String(args.title),
			priority: typeof args.priority === "string" ? args.priority : void 0,
			dueAt: typeof args.dueAt === "string" ? args.dueAt : null
		});
		case "update_todo": return updateTodo(userId, String(args.id), {
			status: args.status,
			title: args.title
		});
		case "search_os": return unifiedSearch(userId, String(args.query));
		case "list_workspaces": return listWorkspaces(userId);
		case "list_events": {
			const from = typeof args.from === "string" ? args.from : (/* @__PURE__ */ new Date()).toISOString();
			const to = typeof args.to === "string" ? args.to : new Date(Date.now() + 6048e5).toISOString();
			return (await import("./platform-extra.server-DgjZyaw1.js")).expandEventRange(userId, from, to);
		}
		case "create_event": return createEvent(userId, {
			title: String(args.title),
			startsAt: String(args.startsAt),
			endsAt: typeof args.endsAt === "string" ? args.endsAt : null,
			location: typeof args.location === "string" ? args.location : void 0
		});
		case "notify_user": return createNotification(userId, {
			title: String(args.title),
			body: args.body ? String(args.body) : void 0,
			category: "ai"
		});
		case "remember": return addMemory(userId, String(args.content), "explicit", "ai");
		case "filter_tasks": return (await import("./platform-extra.server-DgjZyaw1.js")).filterTodos(userId, {
			status: typeof args.status === "string" ? args.status : void 0,
			priority: typeof args.priority === "string" ? args.priority : void 0,
			tag: typeof args.tag === "string" ? args.tag : void 0,
			due: args.due === "overdue" || args.due === "today" || args.due === "upcoming" || args.due === "none" ? args.due : void 0
		});
		case "batch_trash": {
			const extra = await import("./vfs-extra.server-BpLjW_mZ.js");
			const paths = parsePathList(args.paths);
			return extra.bulkTrash(userId, paths);
		}
		case "batch_move": {
			const extra = await import("./vfs-extra.server-BpLjW_mZ.js");
			const paths = parsePathList(args.paths);
			return extra.bulkMove(userId, paths, String(args.destination || "/Home"));
		}
		case "list_tags": return (await import("./vfs-extra.server-BpLjW_mZ.js")).listTags(userId);
		case "batch_copy": {
			const extra = await import("./vfs-extra.server-BpLjW_mZ.js");
			const paths = parsePathList(args.paths);
			return extra.bulkCopy(userId, paths, String(args.destination || "/Home"));
		}
		case "batch_tag": {
			const extra = await import("./vfs-extra.server-BpLjW_mZ.js");
			const paths = parsePathList(args.paths);
			const tags = typeof args.tags === "string" ? args.tags.split(",").map((t) => t.trim()).filter(Boolean) : parsePathList(args.tags);
			return extra.bulkTag(userId, paths, tags);
		}
		case "calendar_range": {
			const extra = await import("./platform-extra.server-DgjZyaw1.js");
			const from = typeof args.from === "string" ? args.from : (/* @__PURE__ */ new Date()).toISOString();
			const to = typeof args.to === "string" ? args.to : new Date(Date.now() + 6048e5).toISOString();
			return extra.expandEventRange(userId, from, to);
		}
		case "zip_files": {
			const paths = parsePathList(args.paths);
			return enqueueJob(userId, {
				type: "zip_create",
				title: `ZIP ${typeof args.name === "string" ? args.name : "archive"}`,
				payload: {
					paths,
					dest: String(args.dest || "/Home/Documents"),
					name: String(args.name || "archive.zip")
				}
			});
		}
		default: fail(400, `Unhandled tool ${name}`);
	}
}
function parsePathList(raw) {
	if (Array.isArray(raw)) return raw.map(String);
	if (typeof raw === "string") try {
		const v = JSON.parse(raw);
		if (Array.isArray(v)) return v.map(String);
	} catch {
		return raw.split(",").map((s) => s.trim()).filter(Boolean);
	}
	return [];
}
async function confirmInvocation(userId, invocationId, allow) {
	const sql = await getSql();
	const row = (await sql.query(`select * from ai_tool_invocations where id = $1 and user_id = $2`, [invocationId, userId]))[0];
	if (!row) fail(404, "Invocation not found");
	if (row.status !== "pending") fail(409, "Invocation is not pending");
	if (!allow) {
		await sql.query(`update ai_tool_invocations set status = 'denied', executed_at = now() where id = $1`, [invocationId]);
		if (row.conversation_id) await sql.query(`insert into ai_messages (id, conversation_id, user_id, role, content, metadata_json, created_at)
         values ($1,$2,$3,'assistant',$4,$5,now())`, [
			uid("msg"),
			row.conversation_id,
			userId,
			`Denied ${row.tool_name}. Nothing was changed.`,
			toJson({ denied: row.tool_name })
		]);
		return {
			status: "denied",
			invocationId,
			summary: `Denied ${row.tool_name}. Nothing was changed.`
		};
	}
	const args = fromJson(row.args_json, {});
	const out = await executeTool(userId, row.tool_name, args, {
		confirmed: true,
		conversationId: row.conversation_id
	});
	await sql.query(`update ai_tool_invocations set status = 'executed', result_json = $1, executed_at = now() where id = $2`, [toJson(out), invocationId]);
	const outDetail = out;
	const summary = `Done — ${typeof outDetail.summary === "string" ? outDetail.summary : typeof outDetail.path === "string" ? `${row.tool_name} completed for ${outDetail.path}.` : typeof outDetail.name === "string" ? `${row.tool_name} completed for ${outDetail.name}.` : `${row.tool_name} completed.`}`;
	if (row.conversation_id) {
		await sql.query(`insert into ai_messages (id, conversation_id, user_id, role, content, metadata_json, created_at)
       values ($1,$2,$3,'assistant',$4,$5,now())`, [
			uid("msg"),
			row.conversation_id,
			userId,
			summary,
			toJson({
				confirmedTool: row.tool_name,
				result: out
			})
		]);
		await sql.query(`update ai_conversations set updated_at = now() where id = $1`, [row.conversation_id]);
	}
	return {
		...out,
		summary
	};
}
var DEFAULT_AI_MODEL = "gemini-4-hydrogen";
/**
* Record one AI call for this user and enforce the budget.
* Inserts first, then counts, so concurrent isolates cannot all slip under
* the limit the way the old in-process Map allowed; an over-limit attempt
* deletes its own row and fails with a typed 429.
*/
async function enforceAiBudget(sql, userId) {
	const id = uid("aiu");
	await sql.query(`insert into ai_usage_events (id, user_id, kind) values ($1,$2,'chat')`, [id, userId]);
	const rows = await sql.query(`select
       count(*) filter (where created_at > now() - interval '60 seconds') as minute_count,
       count(*) filter (where created_at >= date_trunc('day', now())) as day_count
     from ai_usage_events where user_id = $1`, [userId]);
	const minute = Number(rows[0]?.minute_count || 0);
	const day = Number(rows[0]?.day_count || 0);
	if (minute > 20 || day > 300) {
		await sql.query(`delete from ai_usage_events where id = $1`, [id]).catch(() => void 0);
		fail(429, day > 300 ? `Daily AI limit reached (300 requests). It resets at midnight UTC.` : `AI rate limit exceeded (20 requests per minute). Wait a moment and try again.`, "AI_RATE_LIMIT");
	}
}
/** The user's configured model, validated; falls back to the platform default. */
async function resolveAiModel(userId) {
	if (!userId) return DEFAULT_AI_MODEL;
	try {
		const settings = await getSettings(userId);
		const model = String(settings.aiModel || "").trim();
		return /^[a-z0-9][a-z0-9._-]{1,63}$/i.test(model) ? model : DEFAULT_AI_MODEL;
	} catch {
		return DEFAULT_AI_MODEL;
	}
}
var SYSTEM = `You are Trosmos AI, the copilot of Trosmos OS ${OS_VERSION} — a real multi-user web operating environment.

Help the user operate their Trosmos session using tools. Prefer taking action via tools over merely describing it. Never invent private user data, fake metrics, or claim an action succeeded unless a tool result confirms it.

Destructive or mutating tools are held for user confirmation. After confirmation, you will receive the real result.

This is not a host operating system. The Terminal is a Trosmos shell. You cannot access the user's physical machine, camera, or arbitrary websites beyond Trosmos.

Keep replies concise. Use light, precise language. If a capability is limited, say so honestly.`;
async function listConversations(userId) {
	const sql = await getSql();
	try {
		return await sql.query(`select id, title, pinned, created_at, updated_at from ai_conversations where user_id = $1 order by pinned desc, updated_at desc limit 60`, [userId]);
	} catch {
		return sql.query(`select id, title, created_at, updated_at from ai_conversations where user_id = $1 order by updated_at desc limit 60`, [userId]);
	}
}
async function getConversation(userId, id) {
	const sql = await getSql();
	const conv = await sql.query(`select * from ai_conversations where id = $1 and user_id = $2`, [id, userId]);
	if (!conv[0]) fail(404, "Conversation not found");
	const messages = await sql.query(`select id, role, content, tool_name, created_at from ai_messages where conversation_id = $1 order by created_at asc`, [id]);
	return {
		conversation: conv[0],
		messages
	};
}
async function deleteConversation(userId, id) {
	await (await getSql()).query(`delete from ai_conversations where id = $1 and user_id = $2`, [id, userId]);
	return { ok: true };
}
async function chat(userId, input) {
	const apiKey = process.env.GEMINI_API_KEY;
	if (!apiKey) fail(503, "AI is not configured in this environment. Trosmos AI needs a Gemini key on the server.", "AI_NOT_CONFIGURED");
	const message = String(input.message || "").trim();
	if (!message) fail(400, "message required");
	if (message.length > 12e3) fail(400, "message too long");
	const sql = await getSql();
	await enforceAiBudget(sql, userId);
	const model = await resolveAiModel(userId);
	let conversationId = input.conversationId || null;
	if (conversationId) {
		if (!(await sql.query(`select id from ai_conversations where id = $1 and user_id = $2`, [conversationId, userId]))[0]) conversationId = null;
	}
	if (!conversationId) {
		conversationId = uid("cnv");
		const title = message.slice(0, 72);
		await sql.query(`insert into ai_conversations (id, user_id, title, created_at, updated_at) values ($1,$2,$3,now(),now())`, [
			conversationId,
			userId,
			title
		]);
	}
	await sql.query(`insert into ai_messages (id, conversation_id, user_id, role, content, created_at) values ($1,$2,$3,'user',$4,now())`, [
		uid("msg"),
		conversationId,
		userId,
		message
	]);
	const history = await sql.query(`select role, content from ai_messages where conversation_id = $1 order by created_at desc limit 16`, [conversationId]);
	history.reverse();
	const memories = await sql.query(`select content from ai_memories where user_id = $1 order by created_at desc limit 8`, [userId]);
	const messages = [{
		role: "system",
		content: SYSTEM + (memories.length ? `\n\nExplicit memories the user asked to keep:\n${memories.map((m) => `- ${m.content}`).join("\n")}` : "")
	}, ...history.filter((h) => h.role === "user" || h.role === "assistant").map((h) => ({
		role: h.role,
		content: h.content.slice(0, 8e3)
	}))];
	const res = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model,
			messages,
			tools: openaiTools(),
			tool_choice: "auto",
			max_tokens: 1200,
			temperature: .4
		})
	});
	if (!res.ok) {
		const errText = await res.text().catch(() => "");
		fail(503, `Gemini API error ${res.status}${errText ? "" : ""}`, "AI_PROVIDER");
	}
	const choice = (await res.json()).choices?.[0]?.message;
	const toolCalls = choice?.tool_calls || [];
	const pending = [];
	const executed = [];
	const outcomes = [];
	for (const call of toolCalls.slice(0, 6)) {
		const args = (() => {
			try {
				return JSON.parse(call.function.arguments || "{}");
			} catch {
				return {};
			}
		})();
		const out = await executeTool(userId, call.function.name, args, { conversationId });
		const packed = JSON.parse(JSON.stringify(out));
		outcomes.push({
			call,
			out: packed
		});
		if (out.status === "pending_confirmation") pending.push(packed);
		else executed.push(packed);
	}
	let text = (choice?.content || "").trim();
	if (executed.length && !pending.length && outcomes.length) {
		const followMessages = [
			...messages,
			{
				role: "assistant",
				content: choice?.content || "",
				tool_calls: toolCalls
			},
			...outcomes.map(({ call, out }) => ({
				role: "tool",
				tool_call_id: call.id,
				content: JSON.stringify(out).slice(0, 8e3)
			}))
		];
		const follow = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model,
				messages: followMessages,
				max_tokens: 900,
				temperature: .4
			})
		});
		if (follow.ok) {
			const followText = ((await follow.json()).choices?.[0]?.message?.content || "").trim();
			if (followText) text = followText;
		}
	}
	if (!text && executed.length && !pending.length) text = "Done. I ran the requested tools.";
	if (!text && pending.length) text = "I need your confirmation before I make those changes.";
	if (!text) text = "I'm here. Ask me to inspect files, notes, or tasks.";
	await sql.query(`insert into ai_messages (id, conversation_id, user_id, role, content, metadata_json, created_at)
     values ($1,$2,$3,'assistant',$4,$5,now())`, [
		uid("msg"),
		conversationId,
		userId,
		text,
		toJson({
			pending,
			executed
		})
	]);
	await sql.query(`update ai_conversations set updated_at = now() where id = $1`, [conversationId]);
	return {
		conversationId,
		text,
		pending,
		executed
	};
}
async function aiStatus(userId) {
	return {
		configured: Boolean(process.env.GEMINI_API_KEY),
		model: await resolveAiModel(userId),
		tools: TOOLS.map((t) => ({
			name: t.name,
			mutating: t.mutating,
			requiresConfirmation: t.requiresConfirmation
		}))
	};
}
export { aiStatus, chat, confirmInvocation, deleteConversation, getConversation, listConversations };

//# sourceMappingURL=ai.server-CjKJIz3v.js.map