// src/types/connectorText.ts
// Stub types for Anthropic's internal Connector Text format
// This was not included in the leaked source.

export type ConnectorTextBlock = {
  type: 'connector_text'
  text: string
}

export type ConnectorTextDelta = {
  type: 'connector_text_delta'
  text: string
}

export function isConnectorTextBlock(block: any): block is ConnectorTextBlock {
  return block?.type === 'connector_text'
}

export function isConnectorTextDelta(delta: any): delta is ConnectorTextDelta {
  return delta?.type === 'connector_text_delta'
}
