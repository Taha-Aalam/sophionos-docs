# Resources

Save a reference together with the reason to open it again. A page titled **Form design guide** is easier to use later if it also says “Check how to explain a required phone field before the beta.”

Open **Resources** at `/resources` to add, review or edit references.

## Save a useful reference

1. Enter a name and the web address. The web form requires both. Use an HTTP or HTTPS link that you can open again.
2. Choose Website, Article, Video, Document, Podcast, Social Media or Tool. Add a reason in your own words.
3. Choose a [topic](topics.md) and link any relevant areas, goals, projects or tasks. For the form guide, choose **Signup friction** and **Review the signup form**.
4. Mark frequently used material as a favorite. Open the link when you’re ready to use it, then mark the resource completed when you’ve finished the review.

A resource holds the reference and your description. Access to a private document still depends on the service hosting it. Save your conclusions in a [note](notes.md) if you need the reasoning to stay with the project.

## Work through saved material

- **Inbox** collects quick captures that lack a work or topic link. The default routing puts linked captures in **To Review**.
- **Active** is useful for material you’re using now. **Completed** records what you have worked through and can contribute to project and goal progress.
- **Favorite** keeps regular references easy to reach. **Archive** lets you put material away and restore it later.
- Group by topic, area, goal or project. Filter by type to narrow a long list. [Knowledge Hub](knowledge-hub.md) can also match a URL or a phrase in the reason.

## Try it with an assistant

“Save the link I supplied as Form design guide, attach it to Landing page and record why we need it.”

`save_resource` accepts a name and optional details. If the assistant found the URL itself, confirm the destination first. Use `list_resources` to review references and `update_resource` to revise the reason. See [MCP tools](mcp-tools.md).

<!-- Website agent
Show the URL, reason and project link in one example. Avoid claims of page clipping, file hosting or indexing remote document contents.
Sources — src/app/(dashboard)/resources/, src/components/entities/resource-dialog.tsx, src/lib/validators/resource.schema.ts, src/lib/services/resource.service.ts
-->
