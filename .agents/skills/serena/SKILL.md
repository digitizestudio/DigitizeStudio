---
name: serena
description: >-
  Semantic code retrieval, symbol-level editing, and project memory workflow
  powered by the Serena MCP server (oraios/serena). Use when exploring,
  searching, refactoring, or maintaining context across the portfolio codebase.
---

# Serena — Semantic Code Search & Memory Workflow

Use Serena's Language Server Protocol (LSP) tools whenever the `serena` MCP server is connected to locate symbols, trace references, and perform targeted edits without reading entire files unnecessarily.

## Core Workflow

1. **Project Onboarding & Memory:**
   - Check `.serena/memories/` (or Serena's memory tools) for saved architecture decisions, design token mappings, and content schemas before scanning raw files.
   - Persist key structural decisions (routes, component inventory, token conventions) into project memory after major milestones.
2. **Symbol-First Navigation:**
   - Prefer `get_symbols_overview` on a file before reading the full file.
   - Use `find_symbol` and `find_referencing_symbols` to trace components, design tokens, and data schemas across pages cleanly.
3. **Atomic Symbol Edits:**
   - Prefer Serena's symbol-level replacement/insertion tools over broad text replacements when refactoring React/Next.js/TypeScript components or data modules.
4. **Fallback When MCP Not Yet Reloaded:**
   - Serena is configured in `~/.gemini/config/mcp_config.json`. If Serena MCP tools are not yet listed in the active session's toolset, remind the user to reload MCP servers (**Additional Options `...` > MCP Servers**) and use targeted read/search tools in the meantime without stalling progress.
