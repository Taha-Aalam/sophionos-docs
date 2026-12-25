# Inbox

Capture work before you know where it belongs. The Inbox at `/inbox` collects unfinished filing decisions across projects, tasks, notes and resources. Each section shows its own count, and the total tells you how much is waiting.

## What puts a capture in the Inbox?

When SophionOS assigns a status automatically, it checks for the following information.

| Capture | What it needs | Default status once supplied |
| --- | --- | --- |
| [Project](projects.md) | A start date, a due date and at least one area or goal | Planning |
| [Task](tasks.md) | A due date and at least one area, goal or project | To Do |
| [Note](notes.md) | At least one area, goal, project, task or topic | To Review |
| [Resource](resources.md) | At least one area, goal, project, task or topic | To Review |

A due date alone won’t organize a task. A notebook alone won’t organize a note for this rule. Priority, favorites and stars don’t supply missing links. These are defaults for capture. Explicit status changes and the Process forms can also move existing records along.

## Process a set of captures

1. Expand **Landing page** in Projects. Link it to **Open the private beta**, choose the start and end dates and select **Process**.
2. Expand **Review the signup form** in Tasks. Choose Landing page, add a due date and process it.
3. Connect the note **Signup interview findings** to the review task. Add it to the Interviews notebook if that’s where you’ll look for it.
4. Give the saved **Form design guide** resource a topic or project. Return to the original module to review the material when you’re ready.

Processing updates the original record. If it stays in Inbox, check for a missing date or link and review the saved status. Use the matching module’s Inbox tab when you only want to process one type of record.

## Try it with an assistant

“Group my Inbox by type and tell me what each item still needs. Ask me before assigning dates.”

`get_inbox` reads all four groups. A connected assistant can use individual link and update tools when authorized. Updating a project’s dates requires full writes. See [MCP tools](mcp-tools.md).

<!-- Website agent
Show one expanded row and the same task moving to To Do after the user fills in the missing details.
Sources — src/app/(dashboard)/inbox/page.tsx, src/components/entities/inbox-task-process-form.tsx, src/lib/utils/status-routing.ts
-->
