# Contacts

Keep the people behind a project close to the work. When you return to the landing page, you can see who agreed to review the form, what you discussed and when to check back.

Open **Contacts** at `/contacts`. Select a person for **Details** and **Log**.

## Set up a working relationship

1. Enter the person’s name, email and phone in the web form. The phone field accepts 7–15 digits with common separators. Add a role, organization, group, website, LinkedIn address, profile image or background notes as useful.
2. Link the person to relevant areas, goals, projects and tasks. A professional title describes the person. A project or task role describes their part in that piece of work.
3. Choose a follow-up interval, such as 7, 14 or 30 days, or leave follow-up off.
4. After a conversation, open **Log** and record what happened. For example, “Mira will review the shorter signup form after Thursday’s test.” Logging an interaction updates the last interaction time.

## Find the next conversation

Use **Follow-up** to find people whose interval has elapsed. With a positive interval and no previous interaction, a contact can already appear for follow-up. Log the next conversation to restart the interval.

Browse **By Group**, **By Area**, **By Goal** or **By Project** to recover the surrounding work. Favorite regular contacts or archive people you want to keep out of the current list. The [Dashboard](dashboard.md) highlights a short selection of follow-ups, giving extra attention to active projects.

## Try it with an assistant

“Who needs a follow-up about Landing page? Show me the last conversation and any open commitments before drafting a reply.”

`list_contacts`, `get_contact_log_history` and `get_entity` with contact context support this review. The [MCP server](mcp-tools.md) can create a contact from a name alone with full writes. It can log interactions and record an approved message’s delivery. Sending a message requires a separate authorized channel. Linking a person to work doesn’t invite them into your account.

<!-- Website agent
Use fictional names and details. Put the follow-up interval next to the latest log and show the related task. Avoid depicting a sent email action in Contacts.
Sources — src/app/(dashboard)/contacts/, src/components/entities/contact-dialog.tsx, src/lib/services/contact.service.ts
-->
