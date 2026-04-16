#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAllTools } from "./tools/registry.js";
import { ProcessManager } from "./services/processManager.js";

async function main() {
  const processManager = new ProcessManager();
  const server = new McpServer({ 
    name: "local-env-mcp", 
    version: "2.0.0" 
  });
  
  registerAllTools(server, processManager);
  
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error in stdio server:", error);
  process.exit(1);
});
