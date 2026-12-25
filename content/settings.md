# Settings

Use **Settings** at `/settings` to personalize SophionOS, manage connections and review what an external assistant can do with your data. Open Settings from your account menu.

## Your account and daily routine

| Section | What to do |
| --- | --- |
| Profile · `/settings/profile` | Review account details and manage your username and phone number. |
| Preferences · `/settings/preferences` | Choose a theme, interface language and time zone. Check the time zone before scheduling email. |
| [Notifications](notifications.md) · `/settings/notifications` | When available, set up email delivery, daily briefs, a weekly digest and optional AI summaries. |
| Privacy & data · `/settings/privacy` | Review record counts, connected keys and access status. Request a data export or manage account deletion. |

Keep downloaded exports private. Scheduling deletion disables AI access and revokes keys. During the grace period you can cancel the request. Cancelling won’t bring a revoked key back. Once product data is purged, that action cannot be undone. Some records may be retained separately.

## Which connection do I need?

**I want an assistant to read my projects.** Open **AI Access** at `/settings/ai-access`. Check that external access is enabled, then create a dedicated read-only key. In **MCP Server** at `/settings/mcp`, choose your client and follow the [MCP setup guide](mcp-tools.md). Availability depends on your deployment and account.

**I want an automation to use the REST API.** Use **API Access** at `/settings/api-keys` to manage keys. Give each client a recognizable label and choose an expiry where appropriate. Save the secret when shown. Revoke the old key if you lose it or stop using the client.

**I want an AI summary in my email.** Open **AI Providers** at `/settings/ai-providers` to connect your own provider key. Options include Anthropic, OpenAI, Google, xAI, OpenRouter and a custom OpenAI-compatible provider. Check its connection status, then select the provider in Notifications. A provider key lets SophionOS request a summary. A SophionOS API key lets an external client access your account.

**I want another app to sync.** **Integrations** at `/settings/integrations` lists connection records and links to API documentation. Entries labeled Coming Soon are previews. Check the availability of each connector before planning a workflow around it.

## Control and review changes

API-key writes start off disabled. To let a client make changes, enable account-level writes and give its key the appropriate mode. Limited writes support tasks, notes and resources. Full writes add other record types, archiving and unlinking. See the [tool catalog](mcp-tools.md) for exceptions.

Review client activity at `/settings/ai-access/activity`. Revoke one key to disconnect that client. **Disable all AI access** revokes every active API key and stops external API clients and automations. Your signed-in dashboard remains available.

<!-- Website agent
Keep these pages together as Settings. Billing is hidden in the current Core configuration. Do not advertise pricing, automatic sync, or a specific provider as included. Use placeholder keys in examples.
Sources — src/app/(dashboard)/settings/, src/components/settings/, src/lib/ai/provider-registry.ts, src/lib/config/feature-flags.ts, src/lib/api/ai-access-policy.ts
-->
