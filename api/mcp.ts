import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { commands, run, type Command } from './client.ts'

const server = new McpServer({ name: 'mini-character-maker', version: '1.0.0' })
for (const key of Object.keys(commands) as Command[]) {
  const { schema, description } = commands[key]
  server.registerTool(key, { description, inputSchema: schema }, async (args: unknown) => {
    try {
      const result = await run(key, args)
      return { content: [{ type: 'text' as const, text: JSON.stringify(result) }] }
    } catch (err) {
      return { isError: true, content: [{ type: 'text' as const, text: (err as Error).message }] }
    }
  })
}
await server.connect(new StdioServerTransport())
