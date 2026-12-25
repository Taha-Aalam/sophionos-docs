# Knowledge Hub

Find something you saved even when you can’t remember its title or where you filed it. A search for **phone field** can recover an interview note and the form design guide you saved for the same decision.

Open **Knowledge Hub** at `/knowledge`.

## Search three collections at once

Enter at least two characters in the web search box. Results appear in separate groups.

| Group | What can match | Next step |
| --- | --- | --- |
| [Notes](notes.md) | Title or body | Open the full note for the surrounding discussion. |
| [Resources](resources.md) | Name, URL or saved reason | Check why you saved it, then open the source. |
| [Topics](topics.md) | Topic name | Browse all the material assigned to that subject. |

Search matches text without regard to case. It returns up to 20 matches per group. Archived notes and resources are excluded from these results. Use a more specific phrase if a result is missing. For a resource, search your saved details or the domain name. The contents of a remote page aren’t searched.

## Browse without a search term

Clear the search box to return to the three collections. Expand a section, switch its view and review items by status or connection. You can group notes by notebook, browse topics by area, or compare notes and resources filed under one project.

Pin a note, mark a reference as a favorite, edit a resource or create a topic while you’re reviewing material. The changes appear in the corresponding module. When you need a person, goal or task by name, use the [command palette](command-palette.md).

## Try it with an assistant

“Find references to the phone field in our research. Read the matching interview notes and show me the sources behind your summary.”

`knowledge_search` returns grouped matches and note excerpts. `get_note` retrieves the full body. `search` wraps the same matches under `results`. See [MCP tools](mcp-tools.md).

<!-- Website agent
Show one query returning a note through its body and a resource through its saved reason. Keep the topic name distinct from the result titles.
Sources — src/app/(dashboard)/knowledge/, src/lib/services/knowledge.service.ts
-->
