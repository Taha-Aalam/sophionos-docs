# Goals

A goal names the outcome you want. **Open the private beta** can depend on a landing page, a set of interviews and a final decision about who gets an invitation. A goal brings those efforts together so you can check progress across them.

Open **Goals** at `/goals`. Select a card to open the goal’s detail page.

## Turn an outcome into work

1. Name the goal and choose **Short Term**, **Mid Term** or **Long Term**. These are planning categories. Set a target date separately if the outcome has a deadline.
2. Add a description that says what counts as done. Choose a priority and associate the relevant [areas](areas.md).
3. Link [projects](projects.md) for efforts with several steps. Attach individual tasks, notes or resources directly when they support the outcome on their own.
4. Open the goal to inspect the projects, tasks, supporting material and people involved. Follow a link to change the underlying record.

## Read the progress percentage

A project contributes its percentage. A directly linked task contributes a full unit when completed, as does a completed note or resource. Items already accounted for through a linked project are generally counted there. Archived items are excluded.

For example, a goal with one project at 50% and one completed standalone task shows **75%**. The two contributions carry equal weight even if the project contains ten tasks. With no eligible items, the saved progress applies. A completed goal shows 100%.

## Find the right goal

The term tabs narrow the active set. Check **Inactive** if a new goal has no linked work. **Completed** keeps reached outcomes available for review. **Archive** holds goals you have put aside. The [Dashboard](dashboard.md) groups active goals by progress and proximity to their target dates.

## Try it with an assistant

“Show the progress of Open the private beta. Which projects and overdue tasks still need my attention?”

Use `list_goals` to find the right ID, `get_goal_detail` for progress and counts, then `list_projects` and `list_tasks` filtered by goal. See the [MCP reference](mcp-tools.md) for write access.

<!-- Website agent
Illustrate the 75% example with a half-finished Landing page project and the completed standalone task “Confirm beta capacity”.
Sources — src/app/(dashboard)/goals/, src/lib/utils/goals.ts, src/lib/services/goal.service.ts
-->
