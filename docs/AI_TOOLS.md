# Trosmos AI

Trosmos AI is a Grok-backed copilot that acts on your account through a fixed set
of tools. It runs **on the server**, with the same `userId` the rest of the OS
uses, so it can only touch what you can touch.

- Chat is request/response, not token streaming. That keeps a tool confirmation
  attached to one complete assistant turn instead of a half-streamed message.
- Model access uses `XAI_API_KEY` (server-only). Without it the copilot reports
  that it is unavailable — it never fabricates an answer.
- Calls are user-initiated and capped; a conversation keeps a bounded history.

## The confirmation contract

Tools are classified as **read** or **write**.

| Class | Behaviour |
| --- | --- |
| Read | Executes immediately and returns data to the model. |
| Write | Is **not** executed. The call is recorded as `pending_confirmation` and surfaced to you with the exact arguments. Nothing changes until you approve it. |

Approval runs the same tool with the same arguments through `applyMutationFn`,
records the invocation as `executed` (or `denied`), and returns the result to the
conversation. Every invocation — executed, pending, denied or failed — is stored
in `ai_tool_invocations`, so there is always an audit trail of what the copilot
proposed and what you allowed.

`Settings → AI → Confirm file and data changes` controls whether write tools
require confirmation at all. It defaults to on and the docs recommend leaving it
on.

## Tool surface

### Reading

| Tool | What it returns |
| --- | --- |
| `search_files` | Ranked filesystem matches for a query. |
| `list_directory` | Entries in a folder (files, dirs, sizes, mtimes). |
| `inspect_folder` | Folder summary: counts, sizes, largest children. |
| `read_file` | Text content of a file (bounded). |
| `list_notes` | Notes with folder and tags. |
| `list_todos` | Tasks, optionally filtered. |
| `filter_tasks` | Tasks by status, priority, due window or project. |
| `list_events` | Calendar events in a range. |
| `calendar_range` | Events between two instants, recurrence expanded. |
| `list_tags` | Tags in use with counts. |
| `list_workspaces` | Workspaces and which one is active. |
| `get_storage_stats` | Quota used, file count, largest files. |
| `get_system_info` | OS version, workspace, counts, online state. |
| `search_os` | Global search across files, notes, tasks and events. |

### Writing (confirmation-gated by default)

| Tool | Effect |
| --- | --- |
| `create_file` | Creates a file with text or base64 content. |
| `write_file` | Overwrites a file (a version is written first). |
| `create_folder` | Creates a folder. |
| `rename_file` | Renames a path. |
| `move_file` | Moves a path into another folder. |
| `copy_file` | Copies a path. |
| `trash_file` | Moves a path to trash. |
| `restore_file` | Restores from trash. |
| `create_note` | Creates a note. |
| `create_todo` | Creates a task. |
| `update_todo` | Changes a task's status, priority, due date or title. |
| `create_event` | Creates a calendar event. |
| `zip_files` | Archives a set of paths into a `.zip`. |
| `batch_copy`, `batch_move`, `batch_trash`, `batch_tag` | Bulk variants over many paths. |
| `notify_user` | Raises an in-OS notification. |
| `remember` | Stores a durable memory for this account. |

Batch tools are deliberately explicit: the model must name every path, and the
pending confirmation shows the full list.

## Safety properties

1. **Server-side only.** The API key never reaches the browser; tool calls happen
   where the session is verified.
2. **Ownership by construction.** Tools call the same platform/VFS functions the
   UI calls, which filter by `userId`.
3. **Bounded work.** Tool count per turn, file size, result size and history are
   all capped.
4. **No implicit side effects.** A write is a proposal until approved; approval is
   a user action, not a model decision.
5. **Audit trail.** `ai_tool_invocations` records name, arguments, outcome and
   status; the History view reads it.
6. **Memories are opt-in.** `remember` only stores what you asked it to keep, and
   the Privacy tab lists, edits and deletes them.

## Adding a tool

1. Add the JSON schema and description to the tool list in
   `lib/trosmos/ai.server.ts`.
2. Add a case to `executeTool` that calls an existing server function.
3. Mark it read or write; writes must return
   `{ status: "pending_confirmation", ... }` with the arguments to replay.
4. Add the tool to the table above and to the tests if it has parsing logic.
