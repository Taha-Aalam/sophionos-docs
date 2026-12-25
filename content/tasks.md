# Tasks

Capture a promise while it’s fresh, then decide when to act on it. A task such as **Review the signup form** can appear in a project, under a goal and in [My Day](my-day.md) at the same time. Checking it off updates the same task in each view.

Open **Tasks** at `/tasks`.

## Create and schedule a task

1. Enter a name. Add a description with the result you expect.
2. Give it a due date and connect at least one area, goal or project. Without both a date and a connection, a quick capture stays in [Inbox](inbox.md).
3. Choose Low, Medium or High priority. Mark **Important** or **Urgent** if either applies. Star the task for **Focus** to put it in My Day without changing its deadline.
4. Track the work from To Do through In Progress to Completed. Reopen it if you checked it off too soon. Archive work you want to keep out of current lists.

## Decide what to do next

| Question | View |
| --- | --- |
| What still needs a date or a link? | Inbox |
| What’s coming up or late? | Upcoming, Overdue or Calendar |
| What did I choose to work on? | Focus |
| Which items rank highest across projects? | Smart Priority |
| Where does this task belong? | By Area, By Goal or By Project |
| What have I finished or set aside? | Completed or Archive |

**Smart Priority** combines the due date, chosen priority, goal and project links, importance and urgency into a score from 1 to 5. A high score helps you choose. It doesn’t star the task, reschedule it or change your chosen priority.

## Repeat work on a schedule

Enable recurrence, supply a due date and pick an interval and cycle. You can repeat every few days, weeks, months or years. Monthly options include the first or last weekday, second Saturday and last calendar day. Weekday means Monday through Friday.

Completing a recurring task creates the next occurrence with the schedule and work links. For example, complete “Review signup feedback” on its weekly schedule and the next review gets its own task. You can still find the finished occurrence in Completed.

## Try it with an assistant

“Find Review the signup form in Landing page. Show me the linked notes and the last handoff before changing anything.”

Use `list_tasks`, `get_entity` with task context and `resume_task`. With write permission an assistant can save a result as a linked note or complete a task. Those are separate actions. See [MCP tools](mcp-tools.md).

<!-- Website agent
Pair a task row showing priority, star and due date with the same item in My Day. Show the next dated occurrence after completing a weekly task.
Sources — src/app/(dashboard)/tasks/, src/lib/utils/smart-priority.ts, src/lib/utils/task-recurrence.ts, src/lib/services/task.service.ts
-->
