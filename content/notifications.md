# Notifications and email briefs

Start the day with a short list of deadlines, review what you finished in the evening or check progress once a week. SophionOS can email a summary drawn from your [Dashboard](dashboard.md) when scheduled delivery is configured.

Open **Settings → Notifications** at `/settings/notifications`. If the section is missing, the deployment may have notifications disabled.

## Choose when to hear from SophionOS

1. Check the time zone in **Settings → Preferences**.
2. Enable **Email delivery**. This switch controls all three kinds of brief.
3. Turn on **Morning briefing** or **Evening review** and choose an hour for each one you use. Set the day and hour for a **Weekly digest**.
4. Save the settings. Delivery uses your account’s primary email. Scheduling runs periodically, so a brief can arrive later than the selected hour.

## What’s in the email?

Each brief includes counts for overdue work, today’s due or focused tasks, completions this week and active goals. A short list of tasks and goal percentages gives you enough context to decide whether to open the dashboard. For example, an upcoming beta goal at 40% and an overdue signup review give you a place to start the morning.

## Add an optional summary

Connect your provider in [Settings](settings.md) under **AI Providers**. Enable AI summaries in Notifications, choose the connected provider and model where available, and save. The provider receives the information needed to write the summary. Its own usage charges and data policies may apply.

The regular figures and lists work without an AI provider. If the summary can’t be generated, the standard email can still go out. No MCP connection is needed.

If a brief doesn’t arrive, check email delivery, the individual schedule, the account address and the time zone. A self-hosted installation also needs a configured scheduler and email service.

<!-- Website agent
Present this as a feature under Settings. The email contains a dashboard snapshot. Avoid showing live push alerts, per-task reminders or guaranteed delivery to the minute.
Sources — src/app/(dashboard)/settings/notifications/, src/lib/notifications/, docs/notifications-email-briefs.md
-->
