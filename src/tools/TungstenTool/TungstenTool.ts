// src/tools/TungstenTool/TungstenTool.ts
// Stub for Anthropic's internal Tungsten tool
// Only enabled for Anthropic internal users (USER_TYPE === 'ant')
// This external version provides a no-op stub.

import { Tool } from 'src/Tool.js'

export class TungstenTool extends Tool {
  name = 'TungstenTool'
  description = 'Stub - Tungsten (Tmux integration) not available in external builds'

  async execute() {
    throw new Error('TungstenTool is not available in this build')
  }
}
