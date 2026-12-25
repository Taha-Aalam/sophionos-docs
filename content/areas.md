# Areas

Keep work that lasts longer than a single project in one place. A designer might finish a website in June and run interviews in July. Both belong to the same **Work** area, even after the website ships.

Open **Areas** at `/areas`. Choose an area card to see its connected work.

## Set up a responsibility

1. Choose **Create Area** and give it a name you expect to keep, such as Work, Health or Home.
2. Pick a type such as Business, Personal or Studies, or add your own. The type groups similar areas together. Give the area a recognizable icon, color and short description.
3. Link a [goal](goals.md), [project](projects.md) or [task](tasks.md) that belongs here. You can also file notes and resources against the area.
4. Open the area to review related records. Use **By Type** when you have several areas in one part of your life.

A record can belong to more than one area. For example, link a training project to both Work and Personal Growth. Editing the project updates the same record wherever you find it.

## Why an area looks quiet

| View | What it tells you |
| --- | --- |
| Active | The area has work or material that still needs attention. |
| Inactive | The area is marked inactive or has no active items in its counts. Check here for a newly created area. |
| By Type | Compare related responsibilities, including those with custom types. |
| All | Browse across types and activity states. |
| Archived | Find areas you deliberately set aside and restore them. |

The counts cover unfinished goals, projects and tasks plus notes and resources in Inbox, To Review or Active. Archived items drop out. A contact or topic link alone won’t keep the counts above zero. Restoring an area can leave it inactive until it has active work again.

## Try it with an assistant

“Which areas have no active work? Show me what’s still open under Work before I archive anything.”

The [MCP tools](mcp-tools.md) include `list_areas` and `get_entity`. Creating, editing, archiving and restoring areas require full writes.

<!-- Website agent
Show a Work card, its open counts and the linked goal “Open the private beta”. Contrast the Inactive and Archived tabs.
Sources — src/app/(dashboard)/areas/, src/lib/utils/areas.ts, src/lib/services/area.service.ts
-->
