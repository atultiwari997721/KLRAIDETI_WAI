<p align="center">
  <a href="https://github.com/atultiwari997721/KLRAIDETI_WAI">
    <img src="deploy/kritiai-web/assets/512x512.png" alt="KritiAi logo" width="112" height="112">
  </a>
</p>

<h1 align="center">KritiAi</h1>

<p align="center">The autonomous AI coding studio, desktop IDE, and terminal agent.</p>

<p align="center">
  <a href="https://github.com/atultiwari997721/KLRAIDETI_WAI/releases">Download Windows Desktop (.exe)</a> •
  <a href="#features">Features</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#development">Development</a>
</p>

---

### Overview

**KritiAi** is an AI-powered software engineering environment built with a native Electron desktop studio, a SolidJS workspace UI, and a modular TypeScript/Bun agentic runtime. It connects to frontier cloud models as well as local models (Ollama, LM Studio, and custom providers) with full tool execution, LSP code intelligence, and MCP integration.

---

### Features

- **Native Desktop Studio**: Fast Windows desktop application (`KritiAi.exe`) with multi-tab workspaces, integrated terminal, file explorer, diff viewer, and local sidecar engine.
- **Autonomous Agent Loops**: Plans, inspects files, executes shell commands, verifies tests, and iterates until tasks are complete.
- **Multi-Provider Model Routing**: Supports direct API keys, OAuth integrations, free-tier models, and local OpenAI-compatible endpoints.
- **Deep Code Intelligence**: Integrated Language Server Protocol (LSP) diagnostics, symbol navigation, and file watching.
- **Extensible Tooling & MCP**: Built-in file/search/terminal tools plus Model Context Protocol (MCP) server support.

---

### Desktop Installation (Windows)

1. Download the latest **`KritiAi-desktop-win-x64.exe`** installer from [GitHub Releases](https://github.com/atultiwari997721/KLRAIDETI_WAI/releases).
2. Run the installer to set up **KritiAi** with Desktop and Start Menu shortcuts.
3. Launch **KritiAi**, select or open a project folder, and start coding with the AI assistant.

---

### Development

Prerequisites: **Bun** (`>= 1.3.14`) and **Node.js**.

```bash
# Install workspace dependencies
bun install

# Run the CLI / core runtime in development
bun run dev

# Run the Desktop app in development
bun run dev:desktop

# Run the Web UI in development
bun run dev:web
```

#### Building the Windows Desktop Installer

```bash
cd packages/desktop
bun run prebuild
bun run build
bun run package:win
```

---

### Repository Structure

- `packages/desktop` — Electron main process, sidecar manager, NSIS installer packaging, and renderer shell.
- `packages/app` — SolidJS workspace UI, session timeline, composer, settings, and file/diff viewers.
- `packages/ui` — Shared UI component library, KritiAi brand marks, icons, and themes.
- `packages/core` — Effect-based session runner, provider catalog, context management, and tool runtime.
- `packages/opencode` — Core server, HTTP/SSE API, CLI entrypoint, and session orchestration.
- `packages/llm` — Unified LLM protocol adapters and streaming HTTP transport.
- `deploy/kritiai-web` — KritiAi web portal and Windows download landing page.

---

### License

MIT
