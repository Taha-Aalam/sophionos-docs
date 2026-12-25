import { highlightJson } from "./tools";

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Pre-highlighted code HTML for a .code-block panel. */
export function codeBlockHtml(language: string, code: string): string {
  if (language === "json") {
    try {
      return highlightJson(JSON.parse(code));
    } catch {
      return escapeHtml(code);
    }
  }
  return escapeHtml(code);
}
