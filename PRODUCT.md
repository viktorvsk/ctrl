# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Engineering teams adopting AI coding agents (Claude Code, Codex) together: tech leads and developers who need to keep up with what agents produce across their repositories. Individual developers are a real but secondary audience. The landing page's visitor is evaluating CTRL for their team and deciding whether to download it.

## Product Purpose

CTRL is a free macOS app that keeps everything agents leave behind in one local workspace: the questions they need answered, the branches they left unfinished, the prompts and replies of past sessions, and the Markdown and text files they write. Success for the landing page: a visitor understands what CTRL does for a team using agents and downloads it.

## Positioning

Lead promise (confirmed): **Stay in control as AI agents do the work.** CTRL is the place where the team reads, answers and keeps agent output, all on the Mac. Its distinctive mechanisms:

- **Deciders:** agents leave questions as files in the repo, with optional screenshots, diagrams and interactive HTML widgets; you can inspect visuals in a full-screen comparison and gallery lightbox, answer with one key, and CTRL writes the answer back into the file for the agent to read.
- **Branches:** lists every repository in the workspace with its configured remotes, remote deployment status (deployed to remote, not pushed, local remote, or local only), and GitHub private/public visibility icons; finds branches agents left unfinished (not merged, stale, upstream gone, worktrees) with behind/ahead and changed lines; and **Clean & Sync** safely deletes merged, rebased, or squash-merged branches, clean or contained worktrees, and redundant local clones, fast-forwards or locally rebases a configurable secondary branch from the workspace's main branch, pushes both, and warns on unmerged or dirty work.
- **History, Archive and Questions:** searchable Claude Code, Codex and Antigravity conversations from `~/.claude`, `~/.codex` and `~/.gemini/antigravity`, an automatic local session archive (APFS clones) that keeps sessions after agents delete them, and the significant questions and answers in them.
- **Local intelligence, cloud when wanted:** semantic search runs on the Mac. Summaries, Improve and questions use Apple's on-device model (one switch, on by default) or any OpenAI-compatible endpoint: a server the user runs on the Mac, local network or Tailscale (LM Studio, Ollama, llama.cpp over HTTP or HTTPS), which keeps text local and works offline when on the Mac, or a cloud model for more capability. Settings shows "Stays on this Mac" only for endpoints on the Mac. No remote fallback; CTRL never downloads weights.
- **Team sharing through Git & local MCP:** auto-tagged notes form a knowledge base synced to a GitHub repository; a `ctrl-settings.yaml` preset in a repo gives the whole team the same workspace settings; an optional read-only loopback MCP server (`http://127.0.0.1:47821/mcp`) lets agents on the Mac query workspaces, Knowledge Base documents, archived conversations, typed messages, significant questions and decider threads.

## Operating Context

Teams run Claude Code, Codex and Antigravity against their repositories. Agents write plans, decision files, logs and notes; CTRL opens a project folder or repository as a workspace. Workspace views: Read, Write, Split, Graph, Improve. Sidebar sections: Workspace, Deciders, History, Questions; document history is Versions. Knowledge sync uses the active GitHub CLI account.

## Capabilities and Constraints

- macOS 14+ on Apple silicon. Distributed as a signed, notarized `CTRL.dmg` from the GitHub release; the download site is static HTML/CSS on GitHub Pages (`viktorvsk/ctrl`), with the release state switched by the Pages workflow (`data-release`).
- Apple-model summaries need macOS 26+ with Apple Intelligence; an endpoint works on macOS 14+. Users install their own model server before going offline.
- Claims the page may state (confirmed): **free to download**, **runs locally with no CTRL account**, **search, summaries and history work offline**, **cloud models can be used instead of a local model**.
- Not confirmed, must not be claimed: open source, pricing, team/enterprise plans, user counts.

## Brand Commitments

- Name: **CTRL**; the app icon (`site/app-icon.png`) and the in-app identity (the Engineering Pad: green-ink sidebar, green paper surfaces, pencil-indigo actions, checked-red open-question count, SF Pro) as seen in the screenshots. The icon, an evergreen keycap with an ivory ⌃, already belongs to this world.
- Voice: plain, direct and factual; one claim per sentence, real UI names in bold.

## Evidence on Hand

- 32-second 1080p 60fps Cinetic launch video (`site/video/`) in the Engineering Pad identity, built from real screenshots and measured Engineering Pad UI motion with licensed music ("Origami" by Scott Buckley, CC BY 4.0) and CC0 foley.
- Screenshots of Deciders, Branches, History, Questions, Split mode, the graph and the settings preset prompt (`site/screenshots/`), captured from the redesigned app with a fictional "Field Notes" team workspace (authors Dana, Claude, Codex).
- An 11.2-second muted hero loop of the tour's opening (`site/video/ctrl-hero-loop.*`).
- Sample content: the "Field Notes" example workspace (release plan, beta checklist, decisions).
- No testimonials, customer logos, press or metrics exist; do not fabricate them.

## Product Principles

1. The developer stays in control: agents propose, people decide, and decisions are written back where agents read them.
2. Local by default: work and models stay on the Mac; sharing happens through the team's own Git.
3. Show the real product: real UI and real workflow, not abstract illustration.
4. One place for agent output: questions, branches, conversations and files together instead of scattered across terminals and folders.
