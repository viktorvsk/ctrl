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

- **Deciders:** agents leave questions as files in the repo; you answer with one key and CTRL writes the answer back into the file for the agent to read.
- **Branches:** finds branches agents left unfinished (not merged, stale, upstream gone, worktrees) with behind/ahead and changed lines.
- **History and Questions:** searchable Claude Code and Codex conversations from `~/.claude` and `~/.codex`, and the significant questions and answers in them.
- **Local intelligence:** semantic search and document summaries run on the Mac with Apple's on-device model or a local GGUF model; no remote fallback.
- **Team sharing through Git:** auto-tagged notes form a knowledge base synced to a GitHub repository; a `ctrl-settings.yaml` preset in a repo gives the whole team the same workspace settings.

## Operating Context

Teams run Claude Code and Codex against their repositories. Agents write plans, decision files, logs and notes; CTRL opens a project folder or repository as a workspace. Workspace views: Read, Write, Split, Graph, Improve. Sidebar sections in the current app: Workspace, Deciders, Prompt History, Significant Questions (the README and the tour video say "History" and "Questions"; the app's own labels win). Knowledge sync uses the active GitHub CLI account.

## Capabilities and Constraints

- macOS 14+ on Apple silicon. Distributed as a signed, notarized `CTRL.dmg` from the GitHub release; the download site is static HTML/CSS on GitHub Pages (`viktorvsk/ctrl`), with the release state switched by the Pages workflow (`data-release`).
- Apple-model summaries need macOS 26+ with Apple Intelligence; local GGUF models do not.
- Claims the page may state (confirmed): **free to download**, **runs locally with no CTRL account**, **search, summaries and history work offline**.
- Not confirmed, must not be claimed: open source, pricing, team/enterprise plans, user counts.

## Brand Commitments

- Name: **CTRL**; the app icon (`site/app-icon.png`) and the in-app identity (dark navy shell, indigo action color, SF Pro, `CTRL` wordmark in mono) as seen in the product video and screenshots.
- Voice: plain, direct and factual; one claim per sentence, real UI names in bold.

## Evidence on Hand

- 60-second feature tour video with music and on-screen captions (`site/video/`), built from the real UI with the bundled sample workspace.
- Screenshots of Deciders, Branches, the graph and the settings preset prompt (`site/screenshots/`), captured from the current app with a fictional "Field Notes" team workspace (authors Dana, Claude, Codex). The tour video shows shorter sidebar labels ("History", "Questions") than the current app.
- A 12-second muted hero loop of the tour's opening (`site/video/ctrl-hero-loop.*`).
- Sample content: the "Field Notes" example workspace (release plan, beta checklist, decisions).
- No testimonials, customer logos, press or metrics exist; do not fabricate them.

## Product Principles

1. The developer stays in control: agents propose, people decide, and decisions are written back where agents read them.
2. Local by default: work and models stay on the Mac; sharing happens through the team's own Git.
3. Show the real product: real UI and real workflow, not abstract illustration.
4. One place for agent output: questions, branches, conversations and files together instead of scattered across terminals and folders.
