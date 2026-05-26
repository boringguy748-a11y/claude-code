#!/usr/bin/env node

/**
 * Claude Code - Simple CLI wrapper
 * 
 * This provides a basic interface to interact with Claude via the MCP server,
 * without requiring all the internal Anthropic dependencies.
 * 
 * Usage:
 *   claude-code prompt "What is this codebase?"
 *   claude-code repl
 */

import { ChildProcess, spawn } from 'child_process';
import * as readline from 'readline';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

// Start the MCP server
async function startMCPServer() {
  const mcpServerPath = path.join(packageRoot, 'mcp-server', 'dist', 'index.js');
  
  return new Promise((resolve, reject) => {
    const proc = spawn('node', [mcpServerPath], {
      cwd: packageRoot,
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env, CLAUDE_CODE_SRC_ROOT: path.join(packageRoot, 'src') }
    });

    proc.on('error', (err) => {
      console.error('Failed to start MCP server:', err.message);
      reject(err);
    });

    // Give the server a moment to start
    setTimeout(() => resolve(proc), 1000);
  });
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log(`
Claude Code - Leaked Source Interactive CLI
==========================================

This is a minimal wrapper around the Claude Code source code.
For detailed information, see the MCP server or documentation.

Usage:
  npx claude-code-wrapped prompt "Your prompt here"
  npx claude-code-wrapped repl

Available tools via MCP server:
  - list_tools     - List all ~40 agent tools
  - list_commands  - List all ~50 slash commands  
  - search_source  - Grep the source code
  - read_source_file - Read any source file
  - And more...

Installation:
  npm install -g

For dev mode:
  bun scripts/dev.ts

Source: https://github.com/codeaashu/claude-code
    `);
    process.exit(0);
  }

  const command = args[0];

  try {
    if (command === 'repl') {
      await startREPL();
    } else if (command === 'prompt') {
      const prompt = args.slice(1).join(' ');
      if (!prompt) {
        console.error('Usage: claude-code prompt "Your prompt"');
        process.exit(1);
      }
      console.log(`Prompt: ${prompt}`);
      console.log('(Full implementation would connect to Claude API)');
    } else if (command === 'mcp') {
      const mcpProc = await startMCPServer();
      console.log('MCP Server started. Press Ctrl+C to stop.');
      mcpProc.on('exit', () => process.exit(0));
    } else {
      console.error(`Unknown command: ${command}`);
      process.exit(1);
    }
  } catch (err) {
    console.error('Error:', err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}

async function startREPL() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log('Claude Code REPL');
  console.log('Type "help" for commands, "exit" to quit');
  console.log('');

  const prompt = () => {
    rl.question('claude> ', async (input) => {
      const cmd = input.trim();

      if (!cmd) {
        prompt();
        return;
      }

      if (cmd === 'exit' || cmd === 'quit') {
        rl.close();
        return;
      }

      if (cmd === 'help') {
        console.log(`
Available commands:
  help            - Show this help
  tools           - List available tools
  commands        - List available commands
  exit            - Exit REPL

Type any other input as a prompt to Claude.
        `);
        prompt();
        return;
      }

      if (cmd === 'tools') {
        console.log('Tools: See "README.md" or "docs/tools.md" for ~40 available tools');
        prompt();
        return;
      }

      if (cmd === 'commands') {
        console.log('Slash commands: See "docs/commands.md" for ~50 available commands');
        prompt();
        return;
      }

      console.log(`Processing: ${cmd}`);
      console.log('(Full implementation would send to Claude API with context)');
      console.log('');
      prompt();
    });
  };

  prompt();
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
