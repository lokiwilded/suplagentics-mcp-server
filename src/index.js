#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { registerImportTools } from './tools/import-tools.js';

const server = new McpServer({ name: 'suplagentics', version: '0.1.0' });

registerImportTools(server);

const transport = new StdioServerTransport();
await server.connect(transport);
