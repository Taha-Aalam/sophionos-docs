# My Day

Keep today’s deadlines and the work you deliberately chose in one short list. You can focus on next week’s signup review today without moving its due date.

Open **My Day** at `/my-day`.

## What appears here?

| Section | How a task gets there |
| --- | --- |
| Due Today | An open task has today’s date on your device. A starred task due today appears here once. |
| Focus | You starred an open task and it isn’t due today. It can be overdue, due later or undated. |
| Plan My Day | Pick from the remaining open tasks that are neither due today nor already starred. |

Completed and archived tasks stay out of these lists. A task that’s late doesn’t automatically appear under Due Today. For all late work, open **Overdue** in [Tasks](tasks.md).

## Plan a morning

1. Review **Due Today**. If you have to send invitations today, that deadline is already visible.
2. Choose **Plan My Day**, search by name and star **Review the signup form**. It appears in Focus even if the due date is Friday.
3. Open the task to adjust its details or mark it complete. Completing it here also updates the original task and any progress that depends on it.
4. Unstar work you no longer want in Focus. A task due today remains visible until you complete it, archive it or change the date.

A clear day means there are no open tasks due today or in focus. You can still have upcoming work or items waiting in [Inbox](inbox.md).

## Try it with an assistant

“What’s due today, what did I star, and which overdue tasks should I reconsider?”

`get_my_day` returns the two task lists. Ask for the brief to include overdue work, goals, follow-ups and Inbox counts. `update_task` can change focus with write permission. See [MCP tools](mcp-tools.md).

<!-- Website agent
Show one task due today and another starred for today with a later deadline. Keep the later date visible after starring.
Sources — src/app/(dashboard)/my-day/, src/lib/hooks/use-my-day.ts
-->
