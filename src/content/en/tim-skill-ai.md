---
description: Find skills, plugins and MCP servers for Claude, ChatGPT, Codex, Google Antigravity and Gemini by the job you need done. Filter by AI and copy the install command.
---
## Find the right skill, plugin or MCP server for the job

AI assistants such as Claude, ChatGPT and Gemini can do far more once you add **extensions**: skills teach the AI how to do a specific kind of work, plugins bundle several features in one install, and **MCP** servers connect the AI to the apps you already use, such as Gmail, Notion, GitHub or Figma. The catch is that every vendor runs its own marketplace, each with hundreds of entries. Answering a simple question like "what helps my AI make slides?" means opening several directories and reading listing after listing.

The **AI skill, plugin and MCP finder** brings those marketplaces together in one search box. Describe the job you want done in plain words, and the tool expands it into the keywords that marketplaces use, then ranks the best matches. Each result shows which AI it works with, what kind of extension it is, who makes it and the **install command** ready to copy.

## How to use it

1. Type what you want the AI to do in **What do you want AI to do?**, for example "make slides", "send emails", "scrape a website" or "manage tasks". You can also press one of the suggestions.
2. Pick your assistant under **Works with**: Claude, ChatGPT, Codex or Antigravity / Gemini. MCP servers work everywhere, so they appear under every filter.
3. Pick a **Type** if you only want skills, plugins or MCP servers.
4. Press **Copy** to grab the install command or MCP server URL, or **Details** to open the source page with full instructions.
5. Scroll down for **live results from the official MCP Registry** and links to other directories.

The status line under the filters shows how the tool understood your request. If the results are off, rephrase it or type an app name directly, such as "Notion", "Shopify" or "Figma".

## Skills, plugins and MCP: what is the difference?

### Skills

A **skill** (Agent Skills) is a folder of instructions, sometimes with scripts, that teaches an AI how to do one kind of task well. The `pptx` skill teaches Claude to create and edit PowerPoint files, and the `pdf` skill covers reading, merging, splitting and filling PDF forms. A skill does not connect to anything outside; think of it as a playbook the AI opens when it needs it. The Agent Skills format is supported by Claude, Codex, Gemini CLI, Antigravity and many coding tools.

### MCP servers

**MCP** (Model Context Protocol) is an open protocol that lets an AI talk to other software. An **MCP server** exposes tools such as searching email, opening a GitHub issue, reading a Notion database or driving a browser. Because it is a shared standard, the same server works in Claude, ChatGPT, Antigravity, Gemini CLI, Cursor, VS Code and more. There are **remote** servers, where you paste an https address, and **local** servers that you install with a command such as `npx` or `uvx`.

### Plugins

A **plugin** is a one-step install that bundles several pieces: a few skills, one or more MCP servers, slash commands and settings. Claude Code, Codex and Antigravity each have a plugin marketplace. For non-technical users a plugin is usually the easiest route, because it works as soon as it is installed.

## Where the data comes from

The catalog holds more than 500 entries from official sources:

- The **official Claude Code plugin marketplace** run by Anthropic, with 300+ plugins from Notion, Figma, Canva, GitHub, Stripe, Supabase, Sentry and others.
- **Anthropic's skills repository**, including the Word, Excel, PowerPoint and PDF skills, design skills and the skill creator.
- **OpenAI's plugin marketplace** for ChatGPT and Codex, with Gmail, Google Drive, Canva, Figma, Slack, Notion and more.
- The **Google Antigravity marketplace**, with Google's own plugins (Gmail, Docs, Sheets, Slides, Firebase…) and partner plugins.
- A hand-picked list of **popular MCP servers**: GitHub, Playwright, Chrome DevTools, Context7, Notion, Firecrawl, Supabase and others.

The update date is shown under the filters. On top of the catalog, every search also queries the **official MCP Registry** (registry.modelcontextprotocol.io) live for the newest servers.

## How to install in each assistant

- **Claude Code**: run `/plugin install name@claude-plugins-official`. For Anthropic's skills, first add the repository with `/plugin marketplace add anthropics/skills`. In the Claude apps, add a remote MCP server under Connectors with its https address.
- **ChatGPT**: open Apps in settings to browse and enable apps. Custom MCP servers need developer mode.
- **Codex**: open the plugins section in Codex or declare MCP servers in its config file.
- **Google Antigravity**: go to Plugins > Marketplace and press Add, or run `/plugin install name@antigravity-plugins-official` (use `partners` instead of `official` for partner plugins).
- **Gemini CLI, Cursor, VS Code**: add the MCP server to the config file as described on the Details page.

These apps change their menus often, so check the Details page for the current steps.

## Stay safe when installing

MCP servers and plugins can **read your data and take actions for you**: send email, delete files, run commands. So:

- Prefer official releases from the vendor itself, such as GitHub's own GitHub server or Notion's own Notion server.
- Live MCP Registry results are marked **Unvetted** because developers publish them themselves. Read the source or reviews first.
- Grant only the access you need, use separate API keys you can revoke, and read confirmation prompts before the AI does anything important.

## Privacy

The catalog is downloaded and filtered in your browser. For the live results only, the tool sends **one English keyword** (such as "pdf" or "email") to the official MCP Registry. Your full sentence is never sent anywhere, and the site keeps no search history.

## Frequently asked questions

### Is the finder free?

Yes. It is free and needs no sign-up. Some plugins or MCP servers in the catalog may need an account or a paid plan with that vendor.

### Do MCP servers work with ChatGPT?

Yes. MCP is an open standard, and ChatGPT supports MCP servers through apps and developer mode. Claude, Codex, Antigravity, Gemini CLI and Cursor can use the same servers.

### What is the difference between a connector and an MCP server?

A connector or app in Claude or ChatGPT is usually an MCP server that the vendor has listed in its directory, so you can turn it on without typing an address.

### How often is the catalog updated?

The catalog is refreshed from each vendor's official marketplace, and the date of the last update is shown in the tool. MCP Registry results are always live.

### What if I cannot find what I need?

Check the MCP Registry results and the links under **Keep searching elsewhere**, such as Smithery, Glama, PulseMCP, skills.sh and GitHub. You can also ask your AI to build a custom skill with the `skill-creator` skill or an MCP server with `mcp-builder`.
