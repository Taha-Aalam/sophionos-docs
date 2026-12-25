# Context network

Follow the connections behind a piece of work. If you remember a project name but have forgotten who reviewed it, the network lets you trace the project to its contacts and supporting material.

Open **Context network** from the [Dashboard](dashboard.md) or visit `/dashboard/network`.

## Explore the map

1. Search for **Landing page**. Matching names stand out while the rest of the map stays visible for context.
2. Select the project. Its detail panel shows the record type and the items connected to it. Select a connected item to keep exploring.
3. Follow the project to **Review the signup form**, then look for the linked interview note or reviewer. Choose **Open** to go to the underlying record where available.
4. Zoom out or use the minimap to return to the wider picture. The legend identifies record types and their counts.

Use the switches for **Archived**, **Notebooks** and **Topics** to adjust what’s visible. Including notebooks can reveal why two notes appear together. Including topics can connect notes and web references on the same subject.

## Prefer a list?

Switch from **Map** to **List** for a grouped set of links. This is also useful when many records have similar names or the map becomes crowded.

The explorer visualizes stored relationships. To change a connection, edit the relevant record. For a missing item, check the visibility switches, then confirm the link in the original module.

## Try it with an assistant

“Which tasks, contacts and research support Landing page?” The [MCP tools](mcp-tools.md) provide record and relationship lookups such as `get_project_context`, `list_tasks` and `list_resources`. Use the web explorer for the interactive map.

<!-- Website agent
Treat this as a Dashboard detail page. Show Map and List as two views of the same data, with the project selected and its connections visible.
Sources — src/app/(dashboard)/dashboard/network/, src/components/dashboard/network/network-explorer.tsx
-->
