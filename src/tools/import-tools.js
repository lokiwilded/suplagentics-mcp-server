import { scanClaudeProjects, opencodeScan } from '../capabilities/import/scan.js';

// Phase 1 of the architecture plan (see plans/openchamber-fork-port.md and the approved MCP
// server plan) — deliberately just this one tool, and deliberately the pure-data-access half of
// Import History (no opencode-session delegation). Proves SDK wiring + registration + a real
// opencode session actually calling this tool, before any agent-delegation-style tool (which
// needs a live opencode HTTP server to talk to, unlike this one) gets built on top.
export function registerImportTools(server) {
  server.registerTool(
    'suplagentics_import_scan',
    {
      title: 'Scan importable project history',
      description:
        'Scans this machine for opencode session history (from opencode.db) and Claude Code session history (from ~/.claude/projects/) that has not yet been imported into opencode-mem. Returns real per-project session/memory counts and import status — the same data the SuplAgentics dashboard\'s own Import History page shows.',
    },
    async () => {
      const [claude, opencode] = await Promise.all([scanClaudeProjects(), opencodeScan()]);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ claude, opencode }, null, 2),
          },
        ],
      };
    },
  );
}
