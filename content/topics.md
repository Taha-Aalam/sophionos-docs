# Topics

Collect what you know about a subject across projects. **Signup friction** might include interview notes from a private beta and a form design article you’ll use again when you redesign onboarding.

Open **Topics** at `/topics`. Select a card to browse its [notes](notes.md) and [resources](resources.md) together.

## Build a subject collection

1. Give the topic a specific name. “Signup friction” is easier to recognize later than “Research”.
2. Choose the areas where it matters. A topic can belong to more than one area.
3. Select existing notes and resources to link, or assign the topic when you save new material.
4. Open the topic and review its note and resource counts. Favorite it if you return often.

Each note or resource has a single topic field. Assigning a different topic moves the item to that subject. To keep a note in several collections at once, use notebooks. To show what you’re doing with the material, link it to a project or task as well.

## Browse and maintain topics

**Active** and **Inactive** separate current subjects from quiet ones. Check Inactive when a topic has no linked material. **Favorite** brings back selected topics. **By Area** groups subjects by responsibility, and **All** gives you the broader list. Use **Archived** to find a topic you deliberately put away and restore it.

You can also search for the topic name in [Knowledge Hub](knowledge-hub.md). Open the topic to browse its collection even when the individual titles don’t contain the topic name.

## Try it with an assistant

“Find Signup friction and list the notes and resources assigned to it. Which references still need review?”

Use `list_topics`, then pass its ID to `list_notes` and `list_resources`. Full writes allow `create_topic` and `update_topic`. The [MCP reference](mcp-tools.md) explains how to assign individual items.

<!-- Website agent
Show one topic with two kinds of material. Use a single topic picker on each note or resource.
Sources — src/app/(dashboard)/topics/, src/components/entities/topic-dialog.tsx, src/lib/services/topic.service.ts
-->
