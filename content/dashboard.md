# Dashboard

Start with two questions. What needs attention today, and what might slip if you leave it another week? The Dashboard at `/dashboard` brings the answers together from the work you already track in SophionOS.

## Read the overview

Check the counts for focus tasks, overdue tasks, tasks completed this week and active goals. The panels below help explain the numbers.

| Panel | What to look for |
| --- | --- |
| Execution Load | Compare today’s deadlines, overdue tasks, focus, work in progress and completions this week. A task can match several counts. |
| Goal Momentum | See which active goals are Stuck, Moving or Almost done. These groups use current progress and target dates. |
| Activity Map | Scan the last year of task completions and newly created notes and resources. A darker day indicates more recorded activity. |
| Work Health | Find where late work is concentrated by area and project, goals near their deadline with low progress, and tasks missing work links. |
| Knowledge Pipeline | Check recent captures, the review backlog, completed or archived material and the most active topics. |
| [Context network](context-network.md) | See connections across the workspace and open the larger explorer. |
| Relationship Risk | Review up to five due follow-ups, prioritizing contacts connected to active projects. See [Contacts](contacts.md) for the wider list. |

A goal at 75% or above is **Almost done**. Below 25% it’s **Stuck**. A goal below 50% also falls into Stuck when its target is within 14 days or already past. Other active goals are **Moving**. A new goal can appear stuck before anyone has worked on it.

## Use the signals

Suppose **Open the private beta** is at 40% with ten days left. Open [Goals](goals.md) to inspect the work behind that number. If **Landing page** has overdue tasks, check them in [Tasks](tasks.md), star the one that can unblock the launch and use [My Day](my-day.md) to work through it.

## Try it with an assistant

“Summarize today’s priorities, active goals and recent activity. Call out anything overdue.”

`get_dashboard` returns a workspace summary. `get_my_day` with `brief=true` adds a compact daily plan. The [MCP tools](mcp-tools.md) return data for an answer. The charts live in the web app.

<!-- Website agent
Lead with a goal near its deadline and the overdue project that explains it. Use the actual panel labels and avoid presenting the calculated buckets as AI predictions.
Sources — src/app/(dashboard)/dashboard/, src/components/dashboard/analytics/, src/lib/analytics/dashboard-analytics.ts
-->
