# Projects

A project gives a piece of work a beginning, an end and a set of deliverables. **Landing page** is a project. **Open the private beta** is the [goal](goals.md) it helps achieve.

Open **Projects** at `/projects`. Select a project to review its dates, progress, tasks, notes, resources and related contacts.

## From an idea to a plan

1. Capture the project name. Add a short description and priority when you know them.
2. Pick a start date and due date in order, then link at least one area or goal. These three pieces move a new project from **Inbox** to **Planning**. A name alone is enough to save the idea.
3. Add the next [tasks](tasks.md), link the design brief from [Notes](notes.md) and attach reference material from [Resources](resources.md). Connect a [contact](contacts.md) such as the reviewer.
4. Use **In Progress** for work underway, **On Hold** for a pause and **Completed** for finished work. The API calls the In Progress state `active`. Archive a project to set it aside.

## Choose a view

Use **All** or a status tab to scan projects. **By Status** lays them out on a board. **By Area** answers “What do I own across Work and Home?” **By Goal** answers “Which efforts contribute to this outcome?”

## What changes the percentage?

Each eligible task, note and resource contributes one item. Completed items count toward the numerator. For example, two finished tasks, one unfinished task and a note still in review give **2 out of 4, or 50%**. Marking the note completed brings the project to 75%. Archived items are excluded. A completed project displays 100%. A project with no contributing items keeps its stored percentage.

Changing project dates leaves task dates in place. Review open tasks before committing to a shorter schedule.

## Try it with an assistant

“If I move the landing page deadline up a week, which open tasks fall outside the new dates? Preview only.”

`get_project` accepts proposed dates without saving them. `get_project_context` adds working notes and decisions. `update_project` requires full write access. See [MCP tools](mcp-tools.md).

<!-- Website agent
Show the same Landing page project in Planning and in the By Status board. An example date change should leave the task deadlines visible.
Sources — src/app/(dashboard)/projects/, src/lib/services/project.service.ts, src/lib/utils/status-routing.ts
-->
