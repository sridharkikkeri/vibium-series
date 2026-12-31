#!/bin/zsh
# Ask Claude Code to do a browser task using only Vibium's MCP tools.
cd "${0:h}" && claude -p "$1" \
  --mcp-config vibium.json --strict-mcp-config \
  --tools "" --allowedTools "mcp__vibium" \
  --output-format stream-json --verbose < /dev/null | node show-tools.mjs
