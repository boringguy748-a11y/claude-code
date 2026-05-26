# Claude Code - Quick Start Guide

This is the leaked source code of Anthropic's Claude Code CLI tool. It's been partially set up and is now usable in several ways.

## ✅ What's Working

### 1. **MCP Server** (Fully Functional)
The Model Context Protocol server is built and ready to use. It provides tools to explore and understand the codebase.

**Start the MCP server:**
```bash
node /workspaces/claude-code/mcp-server/dist/src/index.js
```

**Available MCP Tools:**
- `list_tools` - List all ~40 agent tools with sources
- `list_commands` - List all ~50 slash commands  
- `get_tool_source` - Read full source of any tool
- `get_command_source` - Read any slash command source
- `read_source_file` - Read any file from src/
- `search_source` - Grep the entire source tree
- `list_directory` - Browse src/ directories
- `get_architecture` - High-level architecture overview

**Use with Claude Desktop or compatible clients:**
```json
{
  "mcpServers": {
    "claude-code-explorer": {
      "command": "node",
      "args": ["/workspaces/claude-code/mcp-server/dist/src/index.js"]
    }
  }
}
```

### 2. **Wrapper CLI** (Basic)
A simple Node.js wrapper script to interact with the system:

```bash
node /workspaces/claude-code/cli-wrapper.mjs --help
node /workspaces/claude-code/cli-wrapper.mjs repl    # Interactive REPL
node /workspaces/claude-code/cli-wrapper.mjs mcp      # Start MCP server
```

### 3. **Documentation**
All documentation is present and comprehensive:

- **Architecture** - [docs/architecture.md](./docs/architecture.md)
- **Tools Catalog** - [docs/tools.md](./docs/tools.md)  
- **Commands Reference** - [docs/commands.md](./docs/commands.md)
- **Subsystems Guide** - [docs/subsystems.md](./docs/subsystems.md)
- **Exploration Guide** - [docs/exploration-guide.md](./docs/exploration-guide.md)
- **Contributing** - [CONTRIBUTING.md](./CONTRIBUTING.md)

### 4. **Source Code**
~1,900 files, 512,000+ lines of TypeScript:
- Full tool implementations (~40 tools)
- ~50 slash commands
- React/Ink terminal UI
- Bridge layer for VS Code/JetBrains integration
- MCP integration
- State management & plugin system

## ⏳ What's In Progress

### Development Mode
To run the CLI in full dev mode (with all features), you would need:
- Anthropic API key setup
- Resolve ~50+ internal Anthropic dependencies (not in npm)
- Full TypeScript compilation

The code is mostly structured for this, but requires internal packages from Anthropic.

## 🛠️ Building from Source

### Option 1: Production Build (esbuild)
```bash
bun scripts/build-bundle.ts
```
Note: This has ~242 build errors due to missing internal modules. Requires stubbing/fixing imports.

### Option 2: Development Build (Bun TS runtime)
```bash
bun scripts/dev.ts --help
```
Note: Also requires resolving internal dependencies. Still in progress.

### Option 3: Dev Scripts
```bash
bun run dev:types    # TypeScript checking
bun run lint        # Code linting
bun run check       # Full checks
```

## 📦 Installed Dependencies

### Root Project
- ✅ Bun 1.3.14 runtime
- ✅ Node packages: @anthropic-ai/sdk, React, Ink, Zod, Commander.js, MCP SDK
- ✅ 137 npm packages total

### MCP Server
- ✅ Compiled TypeScript → JavaScript
- ✅ Ready to run with Node.js 20+

## 🚀 Next Steps

### For Exploration
1. Start the MCP server: `node mcp-server/dist/src/index.js`
2. Use it with Claude Desktop or compatible tools
3. Explore the ~1,900 source files through the MCP interface

### For Development
1. Install Anthropic API key in `.env`
2. Fix remaining import errors (mostly internal Anthropic packages)
3. Run `bun scripts/dev.ts` once imports are resolved
4. Or iterate on the esbuild build: `bun scripts/build-bundle.ts`

### For Understanding
1. Read [docs/architecture.md](./docs/architecture.md) for system overview
2. Read [docs/tools.md](./docs/tools.md) for available tools
3. Use MCP server to explore specific tool/command sources
4. Use grep: `grep -r "pattern" src/` or MCP's search_source tool

## 📚 Documentation Structure

The `prompts/` directory contains sequential build guides (00-16) that explain:
- Runtime shims & feature flags
- Build configuration
- Tool system, command system, services layer
- Bridge IDE integration
- Testing infrastructure

Start with `prompts/00-overview.md` for a roadmap.

## ⚠️ Known Issues

1. **Internal Dependencies** - References to `@anthropic-ai/sandbox-runtime`, TungstenTool, etc. are Anthropic-internal
2. **Build Errors** - esbuild sees ~242 errors from unresolved internal modules
3. **Feature Flags** - Some code uses internal feature flags like `USER_TYPE === 'ant'`
4. **Stubs Created** - Added stubs for `connectorText.ts` and `TungstenTool.ts` to allow partial loading

## 💡 Tips

### Exploring with grep
```bash
# Find all tool definitions
grep -r "extends Tool" src/tools/

# Find command implementations  
grep -r "class.*Command" src/commands/

# Find references to specific features
grep -r "VOICE_MODE" src/ --include="*.ts" --include="*.tsx"
```

### Using the MCP server programmatically
```javascript
// Example: search for tool implementations
const result = await mcpClient.search_source({
  query: "export class.*Tool extends Tool",
  isRegex: true
});
```

### TypeScript information
```bash
# Get type definitions
ls src/types/

# Check what's imported
grep -h "^import" src/main.tsx | sort | uniq
```

## 📝 License

This is the leaked source code from Anthropic (published March 31, 2026). License terms: UNLICENSED.

## 🔗 Resources

- **GitHub Repo** - https://github.com/codeaashu/claude-code
- **MCP Spec** - https://modelcontextprotocol.io
- **Documentation** - See `docs/` directory
- **Original Leak** - Posted by @Fried_rice on X/Twitter

---

**Last Updated**: Build verification completed May 26, 2026
