---
name: CTRL for macOS
description: A calm product page on pad-green paper. Graphite type, one blue pencil for action, the app shown as it is.
colors:
  pencil: "#4b4fd8"
  pencil-deep: "#3a3dbd"
  pencil-wash: "rgba(75, 79, 216, 0.12)"
  on-pencil: "#ffffff"
  red: "#c8372d"
  pad: "#dfecd6"
  grid: "rgba(110, 160, 116, 0.16)"
  grid-major: "rgba(110, 160, 116, 0.3)"
  thumb: "#7fae84"
  ink: "#1f2a23"
  ink-2: "#3a4d40"
  ink-3: "#56695b"
  line: "rgba(31, 42, 35, 0.13)"
  line-strong: "rgba(31, 42, 35, 0.24)"
  paper: "#f7faf3"
  paper-head: "#eaf2e3"
  paper-veil: "rgba(247, 250, 243, 0.6)"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 6.2vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
    fontStretch: "80%"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 2.875rem)"
    fontWeight: 750
    lineHeight: 1.04
    letterSpacing: "-0.015em"
    fontStretch: "84%"
  sub-title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.625rem)"
    fontWeight: 700
    lineHeight: 1.15
    fontStretch: "88%"
  button:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.2
    fontStretch: "95%"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.08em"
  nav:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 550
    lineHeight: 1.2
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  mono:
    fontFamily: "ui-monospace, SF Mono, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  key: "5px"
  control: "8px"
  file: "10px"
  panel: "12px"
  video: "12px"
  full: "50%"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "40px"
  gutter: "clamp(20px, 4vw, 56px)"
  section-block: "clamp(64px, 8vw, 104px)"
  content-max: "1280px"
  header-h: "65px (101px at ≤820px)"
components:
  button-primary:
    backgroundColor: "{colors.pencil}"
    textColor: "{colors.on-pencil}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.pencil-deep}"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.nav}"
    rounded: "{rounded.control}"
    padding: "7px 12px"
  nav-link-current:
    backgroundColor: "rgba(31, 42, 35, 0.09)"
    textColor: "{colors.ink}"
  file-print:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.file}"
  answer-option:
    backgroundColor: "{colors.paper-veil}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
  answer-option-selected:
    backgroundColor: "{colors.pencil-wash}"
  panel:
    backgroundColor: "{colors.paper-veil}"
    rounded: "{rounded.panel}"
  number-balloon:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.full}"
    size: "32px"
---

# Design System: CTRL for macOS

## Overview

**North star: a serious product page that shares the app's paper.**

The app lives in the Engineering Pad world: pad-green canvas, a dark green cover, a blue pencil for action and one red check. The page borrows that palette and type, not the props. It is a plain, confident product page on pad green: a quiet top bar, generous sections divided by hairlines, the app shown as it really looks, and text that explains what each part does.

An earlier version dressed the page as a physical pad: a title-block header, folder tabs, taped and tilted prints, dashed perforations and a full-page grid. It read as neither a notepad nor a website, and was retired. The only trace of the pad left is a faint measuring grid that fades out behind the hero.

**Key characteristics:**
- Pad green from header to footer; the measuring grid appears only behind the hero, masked to fade.
- Sections separated by 1px hairlines, never bands of colour or dashed rules.
- Real app screenshots with their own window corners and a soft drop shadow; no paper frames, tape or rotation.
- Archivo for headings, labels and buttons, in sentence case; SF Pro for sentences and navigation; SF Mono only for files and paths.
- Blue pencil is the only action colour; red only for the answered check.

## Sections

Seven chapters, in this order, each with its own nav link:

| Nav | Heading | Figure |
|---|---|---|
| Markdown | Markdown is the new code | Read/Write/Split/Versions ledger beside the Split screenshot; sub-title "Follow the links agents leave" with the graph |
| Decisions | Make decisions asynchronously without forgetting about them | The `.decider.yml` file and the one-key answer pad beside the Deciders screenshot |
| Branches | Review branches agents never finished | Branches screenshot with numbered balloons keyed to a list |
| History | Explore entire conversation history with your agents | Sessions/Sources/Files touched ledger beside the History screenshot; sub-title "Keep sessions after agents delete them" with a four-column archive ledger |
| Questions | Track significant questions | Full-width Questions screenshot over a four-column ledger: Find, Answer, Rate and note, Filter |
| Offline | Work offline, use local models | A four-column ledger (Summaries, Likely answers, Ask about a card, Your model: Apple, a local server or a cloud model) over the Wi-Fi off checklist panel; cloud models are listed under "Waits for the network" |
| Team | Share knowledge with the team | Auto tags/Knowledge Base/Sync ledger; sub-title "Give everyone the same workspace" with `ctrl-settings.yaml` and the preset screenshot |

The hero opens the page and "Get CTRL for macOS" closes it. Headings are the user's chapter titles verbatim; nav labels are one word.

## Colors

- **Blue Pencil** (`pencil`): primary buttons, the header CTA, the tour link's underline, focus rings (3px outline, 3px offset), selection and the selected answer option. **Pressed Pencil** (`pencil-deep`) is its hover and the colour of a written answer; **Pencil Wash** marks where the visitor's answer landed.
- **Check Red** (`red`): only the check drawn when the decider is answered.
- **Pad Green** (`pad`): the ground of the whole page, including the sticky header.
- **Graphite** (`ink`, `ink-2`, `ink-3`): text in three steps. `ink-2` for ledes, captions, ledger definitions and nav; `ink-3` only for comments in file prints.
- **Lines** (`line`, `line-strong`): 1px hairlines at 13% for section breaks, header and footer rules and inner dividers; 24% for ledger rules and panel borders.
- **Paper** (`paper`, `paper-head`, `paper-veil`): file prints, key caps and balloons; the file-name strip; translucent fills for panels and answer options.

**Rules.** Indigo means "you can act here" or "you acted here", never decoration. Red is one mark only. No dark sections, no white page, no gradients.

## Typography

Archivo (variable `wdth` and `wght`) loads from Google Fonts with `display=swap`; any replacement must keep both axes.

- **Display** (`.h1-main`): Archivo 800, stretch 80%, clamp(3rem, 6.2vw, 5.25rem)/0.95. The hero's "Stay in control" only; "as AI agents do the work" follows in Archivo 600, `ink-2`.
- **Headline** (h2): Archivo 750, stretch 84%, clamp(2rem, 3.4vw, 2.875rem)/1.04, sentence case, max 30ch so long chapter titles break into two lines.
- **Sub-title**: Archivo 700, stretch 88%, clamp(1.375rem, 2vw, 1.625rem). A second block inside a section.
- **Label**: Archivo 700, 13px, 0.08em tracking, upper case. Ledger terms, the answer pad title, the flight panel titles, requirements and footer. The only upper case on the page.
- **Nav**: SF Pro 550 at 15px.
- **Body**: SF Pro 17px/1.55 (16px at ≤720px). Ledes 1.125rem at max 62ch; the hero lede 1.1875rem.
- **Caption**: SF Pro 14px, `ink-2`.
- **Mono**: SF Mono 13.5px/1.65 in file bodies (11px on phones); file names SF Mono 600 at 13px.

## Layout

Content is capped at 1280px with a `gutter` of clamp(20–56px). Sections have block padding of clamp(64px, 8vw, 104px) and a 1px `line` between them. Within a section: headline, lede (40px below), then the figure.

Figures use asymmetric grids: 5fr copy beside 7fr screenshot (hero, ledgers, the decider file) and 8fr screenshot beside a 4fr balloon key or ledger. Ledgers can also run as rows of three or four columns under a full-width figure.

Anchor jumps: `html { scroll-padding-top: header + 8px }`, and each section pulls itself up by its own top padding (`scroll-margin-top: 32px - section padding`), so a nav link lands about 40px below the header on the heading, not on empty padding.

**Responsive:**
- **≤1080px:** every grid becomes one column; ledger rows stack; "for macOS" leaves the brand.
- **≤820px:** the header wraps; the nav becomes a full-width second row that scrolls sideways with a fade at the right edge (`--header-h` 101px).
- **≤720px:** the hero reorders to headline, video, copy. Screenshots crop to the region that matters using per-image `--cx`, `--cy`, `--cw`, `--ch` against the 1600px source, with their own 10px corners and shadow. Steps stack; the flight panel stacks.

## Elevation

Only things that are really separate objects lift: screenshots (`drop-shadow` that follows the window's own corners), the video (12px corners, `--shadow`), file prints (`--shadow-low`), the primary button, and the header once content scrolls under it. Ledgers, panels and steps are flat, drawn with 1px lines.

## Components

- **Header:** sticky bar on pad green with a 1px bottom line: app icon and "CTRL for macOS", seven nav links (current one gets a light graphite fill via `aria-current`), and the pencil CTA ("Download for Mac" when `data-release="ready"`, "Get CTRL" when pending).
- **Buttons:** pencil fill, white Archivo 700, 8px corners, 50px tall; hover deepens and lifts 1px. Every download action has ready and pending twins.
- **Screenshots** (`.print`): the image itself, linked to full size, with a caption that says when the workspace is fictional. No frame.
- **Hero video:** the muted 12-second loop plays only while 25% visible and never under reduced motion; "Watch the full tour" swaps in the 60-second tour with sound in place.
- **Balloons:** numbered circles drawn on the Branches screenshot (paper fill, 2.5px graphite stroke) keyed to a list of 32px circles with a 1.5px border.
- **File prints:** paper, 1px line border, 10px corners, a paper-head strip with the path in SF Mono. Real formats only.
- **Answer pad (signature):** one option per answer with a key cap; pressing 1 or 2 (or clicking) writes the value and time into `user_answer`/`user_answered_at`, updates a polite status line and draws the red check once (700ms stroke).
- **Ledger:** uppercase Archivo terms over SF Pro definitions, divided by 1px `line-strong` rules.
- **Panels** (flight checklist, download steps): paper-veil fill, 1px `line-strong` border, 12px corners, 1px inner dividers.
- **Key caps:** paper, 1px border with a 2px bottom edge, 5px corners.

## Do's and Don'ts

**Do**
- Keep pad green, Archivo, SF Pro and the blue pencil; that is the link to the app.
- Show the app as it really is, at its real corners, with captions that say the workspace is fictional.
- Use sentence-case headings and 1px hairlines.
- Keep the page static under reduced motion.

**Don't**
- Bring back the pad props: title-block header, folder tabs, tape, tilted prints, dashed perforations, a margin rule or a full-page grid.
- Set headings, buttons or nav in all caps; upper case is for small labels only.
- Use a second action colour, gradients, coloured section bands or feature-card grids.
- Use red for anything but the answered check, or SF Mono for anything but files and paths.
- Name specific third-party agents in page copy; say "agents". Paths such as `~/.claude` stay because they are what you add in the app.
