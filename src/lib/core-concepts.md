# Core Concepts

SophionOS connects the work you do, the knowledge behind it and the people involved. Records can link to more than one place, so editing a record updates the same item wherever you find it.

## The core hierarchy

**Areas → Goals → Projects → Tasks** is the main planning path. Each level adds a different kind of context.

| Level | What it represents | Example |
| --- | --- | --- |
| [Area](/areas) | An ongoing responsibility you expect to keep | Work |
| [Goal](/goals) | The outcome you want to reach | Open the private beta |
| [Project](/projects) | A piece of work with a beginning, an end and deliverables | Landing page |
| [Task](/tasks) | A single action you can complete | Review the signup form |

The hierarchy is a common path, not a strict container. A task can link to an area, a goal or a project directly. A project can belong to more than one area. A goal can attach standalone tasks, notes and resources when they support the outcome on their own.

## Status and automatic Inbox routing

The [Inbox](/inbox) collects unfinished filing decisions. When SophionOS assigns a status automatically, it checks for the information below.

| Capture | What it needs | Default status once supplied |
| --- | --- | --- |
| [Project](/projects) | A start date, a due date and at least one area or goal | Planning |
| [Task](/tasks) | A due date and at least one area, goal or project | To Do |
| [Note](/notes) | At least one area, goal, project, task or topic | To Review |
| [Resource](/resources) | At least one area, goal, project, task or topic | To Review |

A due date alone does not organize a task. A notebook alone does not organize a note for this rule. Priority, favorites and stars do not supply missing links. These are defaults for capture. Explicit status changes and the Process forms can also move existing records along.

## How progress is calculated

A [goal](/goals) and a [project](/projects) count their linked work differently. Archived items are excluded in both cases, and a completed record shows 100%.

- **Goal:** a linked project contributes its percentage. A directly linked task, note or resource contributes one full unit when completed. With no eligible items, the saved progress applies.
- **Project:** each eligible task, note and resource contributes one item. Completed items count toward the numerator. With no contributing items, the project keeps its stored percentage.

For example, a goal with one project at 50% and one completed standalone task shows **75%**. The two contributions carry equal weight even if the project contains ten tasks. A project with two finished tasks, one unfinished task and a note still in review shows **2 out of 4, or 50%**. Marking the note completed brings that project to **75%**.

## Knowledge and relationships

- **Notes** can sit in several [notebooks](/notes) at the same time. Removing one membership leaves the note and its other notebooks intact.
- **A note or resource has one [topic](/topics) field.** Assigning a different topic moves the item to that subject. Use notebooks when one note must appear in several collections at once.
- **Resources** hold a reference and your saved reason. Access to a private document still depends on the service hosting it.
- **Contacts** link to areas, goals, projects and tasks. A follow-up interval tracks the next conversation. Logging an interaction updates the last interaction time.
- **The [context network](/context-network)** visualizes stored relationships. To change a connection, edit the relevant record.

## Connected example

These records run through the documentation. Use them to follow how a change in one module appears in another.

| Entity | Example |
| --- | --- |
| Area | Work |
| Goal | Open the private beta |
| Project | Landing page |
| Task | Review the signup form |
| Note | Signup interview findings |
| Resource | Form design guide |
| Topic | Signup friction |
| Contact | Mira |

## Three ways to find a record

| Tool | Finds |
| --- | --- |
| [Command palette](/command-palette) | Module names, creation actions and named records across the app |
| [Knowledge Hub](/knowledge-hub) | Words inside notes, saved URLs and the reasons attached to resources |
| [Context network](/context-network) | What is connected when you only know the starting record |

## AI assistants and the MCP server

The [SophionOS MCP server](/mcp) lets an external AI assistant discover tools and call them through the SophionOS REST API on the account's behalf. Connected context comes from the same records you see in the web app. The client handles the conversation; SophionOS stores the records.

Access is controlled by API keys and a key mode. A read-only key lists, reads and searches. A limited write key adds tasks, notes, resources, work records and selected links. A full write key adds other record types, unlinking and archive tools. Account-level API writes start disabled. Access to files, chat history and outside services stays with each client.

> [!NOTE]
> Linked records are the same record. Editing a project from its module, a view or through an authorized assistant updates the same record everywhere it appears.
