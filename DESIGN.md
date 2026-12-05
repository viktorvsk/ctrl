---
name: CTRL for macOS
description: A green engineer's computation pad. Agents fill the sheets; a person signs the Checked box.
colors:
  pencil: "#4b4fd8"
  pencil-deep: "#3a3dbd"
  pencil-wash: "rgba(75, 79, 216, 0.12)"
  on-pencil: "#ffffff"
  red: "#c8372d"
  pad: "#dfecd6"
  pad-header: "#d5e6ca"
  grid: "rgba(110, 160, 116, 0.22)"
  grid-major: "rgba(110, 160, 116, 0.42)"
  margin-rule: "#7fae84"
  ink: "#1f2a23"
  ink-2: "#3a4d40"
  ink-3: "#56695b"
  paper: "#f7faf3"
  paper-head: "#eaf2e3"
  paper-veil: "rgba(247, 250, 243, 0.55)"
  tape: "rgba(240, 232, 172, 0.78)"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.75rem, 8.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 64"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 70"
  subhead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.15
    fontVariation: "'wdth' 88"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.1
    fontVariation: "'wdth' 72"
  cell-value:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.3
    fontVariation: "'wdth' 92"
  button:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 750
    lineHeight: 1.2
    fontVariation: "'wdth' 95"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "0.14em"
  tab-label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.1em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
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
  file-name:
    fontFamily: "ui-monospace, SF Mono, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  print: "3px"
  control: "4px"
  key: "5px"
  icon: "6px"
  tab: "8px"
  full: "50%"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "40px"
  grid: "24px"
  grid-major: "120px"
  margin: "clamp(14px, 3.2vw, 48px)"
  gutter: "clamp(20px, 4vw, 56px)"
  sheet-block: "clamp(64px, 9vw, 112px)"
  content-max: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.pencil}"
    textColor: "{colors.on-pencil}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.pencil-deep}"
  header-cell:
    backgroundColor: "{colors.paper-head}"
    textColor: "{colors.ink}"
    typography: "{typography.cell-value}"
    padding: "5px 14px 7px"
  header-cell-checked:
    backgroundColor: "{colors.pencil}"
    textColor: "{colors.on-pencil}"
    typography: "{typography.cell-value}"
    padding: "5px 14px 7px"
  header-cell-checked-hover:
    backgroundColor: "{colors.pencil-deep}"
  sheet-tab:
    backgroundColor: "{colors.paper-veil}"
    textColor: "{colors.ink}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.tab}"
    padding: "6px 16px 5px"
  sheet-tab-hover:
    backgroundColor: "{colors.paper}"
  sheet-tab-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  print:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.print}"
    padding: "10px 10px 0"
  tape:
    backgroundColor: "{colors.tape}"
    width: "112px"
    height: "32px"
  file-name:
    backgroundColor: "{colors.paper-head}"
    textColor: "{colors.ink-2}"
    typography: "{typography.file-name}"
    padding: "9px 18px"
  file-body:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    padding: "16px 18px 20px"
  answer-option:
    backgroundColor: "{colors.paper-veil}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
  answer-option-hover:
    backgroundColor: "{colors.paper}"
  answer-option-selected:
    backgroundColor: "{colors.pencil-wash}"
  key-cap:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    height: "1.6em"
  number-balloon:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: "36px"
---

# Design System: CTRL for macOS

## Overview

**Creative North Star: "The Engineer's Computation Pad"**

The page is one sheet-by-sheet engineering pad in pad green. Agents are the draughtsmen who fill the sheets; the visitor is the engineer who signs the Checked box. Everything on the page is either the pad itself (the green ground, its measuring grid, its binding margin, ruled boxes drawn in graphite) or something placed on it (real app screenshots printed and taped down, real files printed on paper, key caps, numbered balloons). The pad never changes colour from top to bottom; sections are sheets separated by perforations, not coloured bands.

Lettering is technical: Archivo condensed caps, the way a title block or a drawing is lettered, carry headings, labels, tabs and buttons. Sentences are set in the Mac's own SF Pro, and SF Mono appears only where a file, path or code is shown. Indigo is the blue pencil: the single action colour, used for what the visitor can do and for what they have just done. Red is reserved for one mark, the check drawn beside a decision once it is answered.

Density is calm and generous. Each sheet has one lettered heading, one lede and one working figure. Motion is a pencil stroke drawn once and then left alone; there is no ambient animation beyond the muted hero loop, and none at all under reduced motion. The world rejects the dark developer-tool hero with a floating screenshot and the grid of feature cards.

**Key Characteristics:**
- Pad green ground across the whole page, with a 24px measuring grid, 120px major lines and a fixed 2px margin rule.
- Graphite ink and 2px ruled boxes for structure: the header block, the sheet tabs, the steps column.
- Real screenshots as paper prints with translucent tape; real files as paper file prints.
- Archivo condensed caps for lettering, SF Pro for sentences, SF Mono only for files.
- Indigo as the only action colour; red only for the answered check.
- Pencil-stroke motion, drawn once, with exponential ease-out.

## Colors

A green engineering pad in graphite, with one blue pencil for action and one red pencil for the check.

### Primary
- **Blue Pencil** (`pencil`): the one action colour, translated from the app's indigo. It fills the primary button and the Checked by you header cell, underlines the tour link, draws every focus ring (3px outline, 3px offset), colours the caret and text selection (at 24% alpha), and marks the selected answer option's border. White text on it measures 6.2:1.
- **Pressed Pencil** (`pencil-deep`): hover state for every indigo fill, the colour of the written `user_answer` value, and the Recommended tag. It is the indigo used for text on paper (7.7:1).
- **Pencil Wash** (`pencil-wash`): a 12% indigo tint behind a written answer value and the selected answer option. It shows where the visitor's answer landed.

### Secondary
- **Check Red** (`red`): the check stroke drawn in the margin beside `user_answer` when the visitor answers the decider file. Nothing else on the page is red.

### Neutral
- **Pad Green** (`pad`): the page ground and the browser theme colour. Every sheet sits on it.
- **Header Green** (`pad-header`): a half-step darker pad behind the sticky header and the footer, so the chrome reads as the top and bottom of the same pad.
- **Grid Green** (`grid`, `grid-major`): the 24px measuring grid at 22% and the 120px major grid at 42%, both offset to start at the margin rule.
- **Margin Green** (`margin-rule`): the 2px binding margin rule and the scrollbar thumb. Decorative only; never carries text.
- **Graphite** (`ink`): all primary text and every structural rule (the stylesheet's `--rule` is the same value). 12.1:1 on pad.
- **Graphite 2** (`ink-2`): secondary text: header cell labels, the subhead, captions, requirements, status lines, file names (7.4:1 on pad).
- **Graphite 3** (`ink-3`): comments inside file prints only (5.6:1 on paper).
- **Print Paper** (`paper`): the stock of prints, file prints, key caps and number balloons; also the text colour on the current (graphite) sheet tab.
- **Paper Head** (`paper-head`): the header block fill and the file-name strip at the top of a file print.
- **Paper Veil** (`paper-veil`): translucent paper (55%) for resting sheet tabs and answer options, so the grid shows faintly through controls that are not yet chosen. The steps column uses the same paper at 50% and inline code at 70%.
- **Tape** (`tape`): translucent pale-yellow masking tape holding prints to the pad.

### Named Rules
**The Blue Pencil Rule.** Indigo means "you can act here" or "you acted here". It is never used for decoration, headings, illustration or background areas beyond the header's Checked cell.

**The One Red Check Rule.** Red appears only as the check stroke drawn when a decision is answered. Do not use it for errors, emphasis, badges or links.

**The Pad Owns the Page Rule.** Pad green is the ground from the header to the footer. There are no dark sections and no white page; paper exists only as objects placed on the pad.

### Sheet structure
Eight sheets: the hero, then Deciders, Branches, History, Files ("Markdown is the new code"), Offline, Team, and Download. A sheet may hold a second block under a lettered sub-title (`.sub-title`, Archivo 800 condensed caps) when one figure cannot carry the claim, as in Files (Split, then the graph) and Team (knowledge base, then presets). The Offline sheet's figure is a ruled two-column checklist (`.flight-sheet`): drawn ticks for what works with Wi-Fi off, drawn clocks for what waits for the network. On phones the six sheet tabs set in Archivo at 66% width so all of them fit.

## Typography

**Display Font:** Archivo, variable width and weight (with Helvetica Neue, Arial)
**Body Font:** SF Pro Text via the system stack (-apple-system, BlinkMacSystemFont, system-ui, Segoe UI, Roboto)
**Label/Mono Font:** Archivo for labels; SF Mono via ui-monospace (with SFMono-Regular, Menlo, Consolas) for files

**Character:** Archivo, condensed through its `wdth` axis, is the engineer's hand lettering: tall, tight, upper case, heavy. SF Pro keeps every sentence native to the Mac the product runs on, and SF Mono marks the literal file formats agents write.

Archivo is currently loaded from Google Fonts by a stylesheet link (axes `wdth` 62–125, `wght` 400–800, `display=swap`), not self-hosted. Any replacement source must keep both variable axes, because the system depends on the width axis.

### Hierarchy
- **Display** (Archivo 800, `wdth` 64, clamp(3.75rem, 8.4vw, 6rem), line-height 0.88, upper case): the hero's "Stay in control" only.
- **Headline** (Archivo 800, `wdth` 70, clamp(2.25rem, 4.6vw, 3.75rem), line-height 0.96, upper case, max 17ch): one per sheet.
- **Subhead** (Archivo 600, `wdth` 88, clamp(1.4rem, 2.4vw, 2rem), line-height 1.15, sentence case, Graphite 2): the hero's second line, "as AI agents do the work".
- **Title** (Archivo 800, `wdth` 72, 1.75rem, line-height 1.1, upper case): step names in the ruled steps column.
- **Cell value** (Archivo 600, `wdth` 92, 19px; 800 with 0.02em tracking for the project name; 750 for the Checked action): header block values.
- **Button** (Archivo 750, `wdth` 95, 18px): primary buttons. The tour text link uses Archivo 650 at 17px.
- **Body** (SF Pro 400, 17px, line-height 1.55; 16px at ≤720px): running text. Sheet ledes are 1.125rem at max 62ch; the hero lede is 1.1875rem at max 36em. Strong text is 650.
- **Caption** (SF Pro 400, 14px, line-height 1.45, Graphite 2): print captions.
- **Label** (Archivo 650, 11px, 0.14em tracking, upper case, Graphite 2): header block cell labels. Related lettered labels share the family and caps: sheet tabs (700, 13px, 0.1em), the answer pad title (750, 13px, 0.12em), requirements and footer (600–650, 13px, 0.08–0.1em), ledger terms (750, 15px, `wdth` 88, 0.06em).
- **Mono** (SF Mono 400, 13.5px, line-height 1.65; 11px at ≤720px): file bodies. File names are SF Mono 600 at 13px; inline code is 0.9em on a paper tint.

### Named Rules
**The Lettering Rule.** Archivo carries headings, labels, tabs, numbers and buttons, almost always in caps. Paragraphs, list items, captions and answer options are always SF Pro in sentence case.

**The Mono Means File Rule.** SF Mono appears only for file names, file contents, paths and code. Never for labels, stats or decoration.

## Layout

The page is a vertical pad of six sheets: the hero, Deciders, Branches, History, Team and Get CTRL. The ground carries two grids, 24px minor and 120px major, positioned to start at the margin rule. A fixed 2px margin rule stands at `margin` (clamp 14–48px) from the left edge for the whole scroll; content starts one `gutter` (clamp 20–56px) to the right of it and is capped at 1280px.

Each sheet has block padding of clamp(64px, 9vw, 112px) (the hero runs tighter on top), and adjacent sheets are separated by a 2px dashed perforation in graphite at 32%. Within a sheet the order is headline, lede (40px below), then the working figure.

The working figures use asymmetric two-column grids: 5fr copy beside 7fr print for the hero and the pose-and-answer sheets (the question or file on the left, the app on the right), and 8fr print beside a 4fr balloon key on Branches. Gaps run clamp(28–32px, 4–5vw, 56–72px). The download sheet is a single ruled column.

Spacing steps in use are 8, 16, 24, 32 and 40px, with 10–14px inside dense controls.

**Responsive rules:**
- **≤1080px:** every two-column grid collapses to one column; the header block drops the By cell; the hero print's rotation eases to 0.6deg and its width caps at 880px (other prints at 960px).
- **≤720px:** the header block keeps only Project (without "for macOS") and Checked by you, and the header height drops to 100px. The hero reorders to headline, print, then copy. Screenshot prints crop to the region that matters, using per-image `--cx`, `--cy`, `--cw` and `--ch` values against the 1600px source. Steps stack their name above their content. Body text drops to 16px and file bodies to 11px. Tape shrinks to 84×26px.
- **≤420px:** sheet tabs tighten to 4px gaps, 9px padding and 11.5px text so all four tabs stay visible.
- Sheet tabs scroll horizontally without a scrollbar when they overflow. Anchor jumps account for the sticky header through `scroll-padding-top`.

### Named Rules
**The Margin Rule.** One green margin rule runs the full height of the page at the `margin` offset, and the grid is measured from it. Content never crosses to its left.

## Elevation & Depth

Depth is physical and sparse. The pad and everything ruled onto it (header block, tabs, steps, ledger, perforations) are flat and defined by graphite lines. Only objects placed on the pad lift off it: prints, file prints, tape, the primary button, and the header once content scrolls under it.

### Shadow Vocabulary
- **Placed print** (`box-shadow: 0 14px 30px -12px rgba(31, 42, 35, 0.38), 0 2px 5px rgba(31, 42, 35, 0.12)`): screenshot prints, and the primary button on hover.
- **Low print** (`box-shadow: 0 6px 16px -8px rgba(31, 42, 35, 0.3), 0 1px 2px rgba(31, 42, 35, 0.1)`): file prints and the primary button at rest.
- **Stuck header** (`box-shadow: 0 10px 24px -16px rgba(31, 42, 35, 0.5)`): added to the sticky header after 4px of scroll.
- **Tape** (`box-shadow: 0 1px 3px rgba(31, 42, 35, 0.14)`): the barely lifted edge of masking tape.

### Named Rules
**The Placed Object Rule.** A shadow means a physical object lies on the pad. Ruled boxes drawn on the pad use 2px graphite borders and never a shadow; the one exception is the sticky header, which casts a soft shadow only while content scrolls under it.

## Shapes

Ruled structures are square: the header block, its cells, the steps column and the ledger have no radius. Paper objects have barely softened corners (3px for prints and file prints). Controls are 4px, key caps 5px, the app icon 6px. Sheet tabs are the only shape with a larger radius (8px, top corners only, no bottom border) so they read as file tabs standing on the header's bottom rule. Number balloons are true circles with a 2.5px graphite stroke.

Rules are 2px graphite for structure, 1.5px graphite at 20–30% for subdivisions (file-name strip, ledger rows), and 2px dashed graphite at 32% for sheet breaks. Ticks and checks are round-capped strokes drawn on a 24px box.

Only the hero print is rotated (1.1deg). Tape strips sit at -7deg, -2deg and 6deg, depending on whether they hold a corner or the top centre.

## Components

### Header Block (navigation)
The sticky title block of the pad, set like the title block of an engineering drawing.
- **Structure:** a four-cell grid (1.7 / 0.7 / 1.3 / 1.3 fr) in a 2px graphite box on Paper Head, cells divided by 2px graphite rules, sitting on Header Green with a 2px graphite bottom rule.
- **Cells:** PROJECT (app icon + CTRL for macOS, links to the top), SHEET n of 6 (updated live as sheets cross the middle of the viewport, tabular figures, hidden from assistive tech), BY Claude Code, Codex, and CHECKED BY YOU.
- **Checked by you:** the indigo cell that holds the primary action; the whole cell is the hit area. Hover deepens to Pressed Pencil; focus draws a 3px graphite ring inset 6px. It reads "Download for Mac" when `data-release="ready"` and "Get CTRL" (jumping to the download sheet) when pending.
- **Mobile:** see the Layout responsive rules.

### Sheet Tabs
Identical file tabs hanging from the header: Deciders, Branches, History, Team.
- **Style:** Archivo caps on Paper Veil, a 2px graphite border with no bottom edge, 8px top corners, 6px gaps.
- **States:** hover fills with Print Paper; the tab of the sheet in view (`aria-current`) inverts to Graphite with Paper text. Colour transitions run 160ms.

### Buttons
- **Shape:** gently squared (4px), 2px graphite border, minimum height 52px.
- **Primary (pencil button):** Blue Pencil fill, white Archivo 750 at 18px, 12px × 24px padding, low print shadow.
- **Hover / Active:** fill deepens to Pressed Pencil, lifts 1px and takes the placed-print shadow; active returns to rest. 160ms ease-out.
- **Focus:** a 3px Blue Pencil outline at 3px offset, as everywhere on the page.
- **Text link:** Archivo 650 at 17px with an indigo underline 0.3em below; a lighter SF note follows it ("· 1 min, with sound"). Plain links underline at 1.5px and turn the underline indigo on hover.
- **Release states:** every download action has a ready twin (downloads `CTRL.dmg`) and a pending twin ("Get CTRL"); the root `data-release` attribute shows one.

### Taped Prints
Real app screenshots and video presented as photographic prints taped onto the pad.
- **Style:** Print Paper border (10px, open at the bottom into the caption), 3px corners, placed-print shadow, one or two translucent tape strips overlapping the top edge.
- **Caption:** SF Pro 14px in Graphite 2, naming what is shown and that the workspace is fictional where it is.
- **Hero print:** holds the muted 12-second loop, which plays only while at least 25% visible and never under reduced motion (controls appear instead). "Watch the full tour" swaps in the 60-second tour with sound in the same print, scrolls it to centre and focuses it.
- **Behaviour:** each screenshot links to its full-size image. On narrow screens it crops to its region of interest.

### Balloon Callouts
Engineering balloons that key numbered points on a print to a list beside it.
- **On the print:** SVG circles (radius 28 in the 1600-wide image space) in Print Paper with a 3.5px graphite stroke and an Archivo 800 numeral, with round-capped Print Paper leaders reaching the row they mark.
- **Key:** a list of 36px Print Paper circles with a 2.5px graphite stroke and Archivo 800 numerals, each beside a bold term and one sentence.
- **Motion:** the leaders are static in the build.

### File Prints
The literal files agents write, printed on paper.
- **Style:** Print Paper with 3px corners and the low print shadow; a Paper Head strip carries the file path in SF Mono 600 at 13px over a 1.5px rule.
- **Body:** preformatted SF Mono at 13.5px/1.65 with two-space tabs; comments in Graphite 3. Content is the real format (`.decider.yml`, `ctrl-settings.yaml`).
- **Written state:** an answered value turns Pressed Pencil, bold, on Pencil Wash with 3px corners, transitioning over 400ms.

### Answer Pad (signature)
The page's memorable moment: the visitor answers the decider file with one key.
- **Structure:** a lettered title ("Answer it here"), then one full-width option per answer: a key cap with the number, the option text in SF Pro 500 at 16px, and a Recommended tag (Archivo 700, 11px caps, Pressed Pencil) where the file says so.
- **Option states:** Paper Veil at rest, Print Paper on hover, Pencil Wash with a Blue Pencil border when selected (`aria-pressed`).
- **Interaction:** pressing 1 or 2 while the pad is in the middle of the viewport (or clicking an option) writes the value and an ISO timestamp into `user_answer` and `user_answered_at`, updates a polite live status line, and draws the red check.
- **The check:** a 52px red stroke (5px, round caps) in the margin left of the answer line, drawn with a 700ms dash-offset stroke on the system ease-out; it redraws on every answer. It scales to 40px at ≤1080px and 30px at ≤720px.

### Key Caps
- **Style:** Print Paper, 1.5px graphite border with a 3px bottom edge, 5px corners, Archivo 700 at 0.8em, 1.6em square minimum. Used inline in copy and inside answer options.

### Ruled Steps
The download sheet's numbered steps, ruled like the header block.
- **Style:** one 2px graphite box on paper at 50%, steps divided by 2px graphite rules. A number balloon sits in the left padding; the step name is lettered in Title style in a 15rem column beside its content (max 60ch).
- **First steps list:** each item is preceded by a graphite tick.
- **Mobile:** the name stacks above the content.

### Ledger
A ruled list of terms and definitions: Archivo caps terms over SF Pro definitions, rows divided by 1.5px graphite rules at 30%, with a closing rule at the bottom.

### Trust Ticks
Graphite pencil ticks (20px, 2.6px round stroke) beside the three confirmed claims, followed by the lettered requirements line.

### Sheet Breaks and Footer
Sheets are divided by a 2px dashed graphite perforation at 32%. The footer repeats the header's Header Green and 2px top rule, with the product name and release-notes link in lettered caps.

## Do's and Don'ts

### Do:
- **Do** keep Pad Green with its 24px and 120px grid as the ground of every sheet, measured from the margin rule.
- **Do** use Blue Pencil for every action and focus state and for showing where the visitor's own answer landed, and nothing else.
- **Do** reserve Check Red for the check drawn when a decision is answered.
- **Do** letter headings, labels, tabs and buttons in Archivo condensed through the `wdth` axis (64–95), mostly in caps, and set every sentence in SF Pro.
- **Do** show real app screenshots as taped prints and real file formats as file prints, with captions that say when a workspace is fictional.
- **Do** draw structure with 2px graphite rules (header block, tabs, steps), and keep shadows for objects placed on the pad.
- **Do** draw pencil strokes once with the system ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), and keep the page static under reduced motion.
- **Do** keep a ready and a pending twin for every download action, switched by `data-release`.

### Don't:
- **Don't** build a dark developer-tool hero with a floating screenshot, or a grid of feature cards.
- **Don't** introduce a second action colour, a gradient, or coloured section bands; the pad never changes colour.
- **Don't** use red for errors, emphasis, badges or links.
- **Don't** set paragraphs, captions or answer options in Archivo or in all caps.
- **Don't** use SF Mono for anything that is not a file, path or code.
- **Don't** put a shadow on a ruled box (other than the stuck header), or round the corners of the header block, steps or ledger.
- **Don't** rotate prints other than the hero print, or loop decorative motion; the only motion is a stroke drawn once, a state change, or the muted hero loop.
- **Don't** add eyebrow labels above sheet headlines; each sheet opens with its lettered headline.
