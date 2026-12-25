import type { ConfigTab } from "@/components/ConfigTabs";
import { codeBlockHtml } from "./code";

const GENERIC_JSON = JSON.stringify(
  {
    mcpServers: {
      sophionos: {
        command: "npx",
        args: ["-y", "@sophionos/mcp-server"],
        env: {
          SOPHIONOS_API_KEY: "sop_REPLACE_LOCALLY",
          SOPHIONOS_API_URL: "https://your-sophionos.example",
        },
      },
    },
  },
  null,
  2,
);

const CLAUDE_CODE_COMMAND =
  "claude mcp add --transport stdio \\\n  --env SOPHIONOS_API_KEY=sop_REPLACE_LOCALLY \\\n  --env SOPHIONOS_API_URL=https://your-sophionos.example \\\n  sophionos -- npx -y @sophionos/mcp-server";

const CODEX_TOML = `[mcp_servers.sophionos]
command = "npx"
args = ["-y", "@sophionos/mcp-server"]

[mcp_servers.sophionos.env]
SOPHIONOS_API_KEY = "sop_REPLACE_LOCALLY"
SOPHIONOS_API_URL = "https://your-sophionos.example"`;

const OPENCODE_JSON = JSON.stringify(
  {
    $schema: "https://opencode.ai/config.json",
    mcp: {
      servers: {
        sophionos: {
          type: "local",
          command: ["npx", "-y", "@sophionos/mcp-server"],
          environment: {
            SOPHIONOS_API_KEY: "sop_REPLACE_LOCALLY",
            SOPHIONOS_API_URL: "https://your-sophionos.example",
          },
        },
      },
    },
  },
  null,
  2,
);

export function getClientConfigTabs(): ConfigTab[] {
  return [
    {
      id: "claude-desktop",
      label: "Claude Desktop",
      path: "macOS: ~/Library/Application Support/Claude/claude_desktop_config.json · Windows: %APPDATA%\\Claude\\claude_desktop_config.json",
      language: "json",
      html: codeBlockHtml("json", GENERIC_JSON),
    },
    {
      id: "claude-code",
      label: "Claude Code",
      path: "Run in a terminal. Add --scope user to make the server available in all projects.",
      language: "bash",
      html: codeBlockHtml("bash", CLAUDE_CODE_COMMAND),
    },
    {
      id: "cursor",
      label: "Cursor",
      path: ".cursor/mcp.json in a project, or ~/.cursor/mcp.json for all projects",
      language: "json",
      html: codeBlockHtml("json", GENERIC_JSON),
    },
    {
      id: "codex",
      label: "Codex",
      path: "~/.codex/config.toml, or .codex/config.toml in a trusted project",
      language: "toml",
      html: codeBlockHtml("toml", CODEX_TOML),
    },
    {
      id: "antigravity",
      label: "Antigravity",
      path: "~/.gemini/config/mcp_config.json (global) or .agents/mcp_config.json (workspace)",
      language: "json",
      html: codeBlockHtml("json", GENERIC_JSON),
    },
    {
      id: "opencode",
      label: "OpenCode",
      path: "opencode.json in a project, or ~/.config/opencode/opencode.json (global)",
      language: "json",
      html: codeBlockHtml("json", OPENCODE_JSON),
    },
    {
      id: "generic",
      label: "Generic client",
      path: "Any client that reads an mcpServers JSON block",
      language: "json",
      html: codeBlockHtml("json", GENERIC_JSON),
    },
  ];
}
