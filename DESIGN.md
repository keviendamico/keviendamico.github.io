---
name: Kevien Damico
description: Portfolio di un backend developer, letto come un repository: superfici piatte, filetti sottili, diagrammi che spiegano meccanismi.
colors:
  canvas: "#0d1117"
  canvas-recessed: "#151b23"
  surface: "#1c232d"
  hairline: "#2b3440"
  ink: "#e6edf3"
  ink-muted: "#9aa7b2"
  signal-blue: "#4f8fe8"
  signal-blue-bright: "#79b8ff"
  on-signal: "#ffffff"
  gate-green: "#3fb950"
  gate-green-wash: "rgba(63, 185, 80, 0.14)"
  dot-neutral: "#8b949e"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.3rem, 1rem + 1vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.25
  title-sm:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
  meta:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
rounded:
  pill: "999px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  round: "50%"
spacing:
  gutter: "1.25rem"
  card: "1.25rem"
  section: "3.5rem"
  stack: "0.6rem"
  block: "2.25rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.lg}"
    padding: "0.55rem 1.1rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0.55rem 1.1rem"
  project-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "1.25rem"
  diagram-frame:
    backgroundColor: "{colors.canvas-recessed}"
    rounded: "{rounded.lg}"
    padding: "1.1rem"
  inner-node:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.6rem 0.8rem"
  repo-chip:
    backgroundColor: "{colors.canvas-recessed}"
    textColor: "{colors.signal-blue-bright}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "0.2rem 0.5rem"
  segmented-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.35rem 0.85rem"
  segmented-tab-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  status-chip:
    backgroundColor: "{colors.canvas-recessed}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "0.1rem 0.4rem"
  status-chip-gate:
    backgroundColor: "{colors.gate-green-wash}"
    textColor: "{colors.gate-green}"
  tool-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "2rem"
    padding: "0 0.5rem"
---

# Design System: Kevien Damico

## Overview

**Creative North Star: "The Readable Repository"**

The site is built to feel like the place its audience already reads code: a GitHub-dark canvas, a single blue signal, hairline borders, flat panels, and the same colored language dots that sit beside every repository. Nothing is decorative. Every visual either names a technology or explains how a system works: flows with nodes and a moving token, chains of services joined by labelled edges, a kanban board reproduced at small scale.

Density is calm and document-like. A single centered column (1040px max) carries short sections separated by generous vertical padding, and the text sits in muted grey so the white headings, blue links and green approval marks stand out. The page follows the visitor's OS theme: dark is the reference, and a light palette swaps every neutral and darkens both blues and the green without changing any structure.

The featured-projects section is where the system gets its signature. It adds a reserved green for the human-approval step, a monospace voice limited to service, topic and repository names, and diagram primitives (round nodes on a 2px track, a rotated-square gate, dashed loops and terminal edges) that all recur from the same few tokens.

**Key Characteristics:**
- GitHub-dark neutrals with a full light-mode mirror via `prefers-color-scheme`.
- One blue for action and emphasis; green appears only where a human approves.
- Flat, hairline-bordered surfaces layered by tone, not shadow.
- System sans for everything; mono only for identifiers.
- Diagrams built from CSS primitives: round nodes, a 2px track, chevron-tipped edges, dashed loops.
- Colored circular dots identify languages and technologies.

## Colors

A cool blue-grey dark palette with one blue signal and one green reserved for a single meaning. Values in the frontmatter are the dark (default) scheme; the light scheme replaces them one for one (see `.impeccable/design.json`).

### Primary
- **Signal Blue**: fill of the primary button, outline of flow nodes and timeline dots, hover border of cards and tool buttons, border of the highlighted chain node and featured project card.
- **Signal Blue Bright**: every text use of the accent: links, the hero role line, timeline dates, flow notes, chain edge labels, repository chips, the focus ring.

### Secondary
- **Gate Green**: the human-approval step and nothing else. Colors the gate diamond's border, the gate stage name and note, the "human" actor name, the focused board column title, the lifted board card border and the accent status chip.
- **Gate Green Wash** (14% green): fill of the gate diamond and the accent chip; also the pulse ring of the gate animation.

### Neutral
- **Canvas**: page background; the sticky header uses it at 85% with an 8px blur.
- **Canvas Recessed**: inset panels that hold diagrams (flow, chain, board frame), the dialog body, and small chips.
- **Surface**: raised content inside those panels: project cards, chain nodes, board cards, selected tab, tool buttons.
- **Hairline**: every 1px border and divider, the 2px flow track, timeline spine and chain edges.
- **Ink**: headings and primary text; **Ink Muted**: body prose, descriptions, meta lines, nav links at rest.
- **On Signal** (white): text on the primary button.
- **Dot Neutral**: fallback language/technology dot when no brand color is known.

### Named Rules
**The One Signal Rule.** Blue is the only accent for action and emphasis: the darker value fills or outlines, the brighter value is used for text. Never introduce a second interactive hue.

**The Gate Rule.** Green means "a human approves here." It never marks success, status, or decoration elsewhere on the page.

**The Language Dot Rule.** Technologies are marked by a small circle (0.55-0.6rem) in their recognisable brand or GitHub-linguist color, set through `--dot-color`; unknown ones fall back to Dot Neutral. The dot is the only place external brand colors enter the page.

## Typography

**Display Font:** System sans (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial)
**Body Font:** Same system sans stack
**Label/Mono Font:** ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas (featured section only)

**Character:** The OS's own interface face, the same one the visitor's editor and GitHub use. As built, hierarchy comes from size and weight (400 / 600 / 700) within that one stack.

### Hierarchy
- **Display** (700, 2.75rem): the name in the hero, once.
- **Headline** (700, 1.6rem): section titles.
- **Title** (700, 1.3rem, rising to 1.5rem on the lead case; line-height 1.25, balanced wrap): case-study titles.
- **Title Small** (700, 1.05rem): project card titles, timeline roles.
- **Body** (400, 1rem, line-height 1.55): prose, held to 42-46rem measure in muted ink.
- **Label** (600, 0.85-0.95rem): buttons, tabs, nav links, inline actions.
- **Meta** (400-600, 0.7-0.8rem): card meta, flow descriptions, board text and chips, captions. Counts use tabular numerals.
- **Mono** (400, 0.75-0.85rem): service, topic and repository names.

### Named Rules
**The Identifier Rule.** Monospace is used only for real identifiers: service names in chain nodes, topics and endpoints on edges, repository chips. Plain-language labels inside the same diagrams stay in sans.

## Layout

A single centered column (max-width 1040px, 1.25rem side gutters) with sections padded 3.5rem top and bottom; the hero gets 5rem above and is center-aligned, everything else is left-aligned. Grids are intrinsic: skills use `auto-fit` columns of at least 220px, projects `auto-fill` at 280px with the featured card spanning two. Case studies alternate between a full-width lead (flow diagram, then a 1.1fr / 1fr split of decisions and demo board) and a two-up pair of secondary cases.

Breakpoints are content-driven: 880px collapses the horizontal flow into a vertical list with a connector line and stacks two-column case layouts; 720px turns the nav into a toggle menu; 640px un-spans the featured project card and makes the dialog full-screen; 480px stacks the board columns and the actor list. Internal rhythm uses small rem steps (0.4, 0.6, 1, 1.25rem) inside components and 2-2.25rem between blocks of a case study. Anchor scrolling is smooth with a 4.5rem offset for the sticky header and is disabled under reduced motion.

## Elevation & Depth

Depth comes from tonal layering: Canvas, then Canvas Recessed panels, then Surface cards inside them, each edged with a 1px hairline. Shadows are rare and reserved for objects that are meant to read as lifted off the page: the demo board frame, the single "in review" card on it, the modal viewer, and the moving token on the flow track. Hover answers with a 1-2px upward shift and a blue border, not with a shadow.

### Shadow Vocabulary
- **Board lift** (`box-shadow: 0 18px 40px -24px rgba(0,0,0,0.6)`): the demo kanban frame, presented as a screenshot-like object.
- **Card lift** (`box-shadow: 0 8px 18px -10px rgba(0,0,0,0.55)`): the one board card in the approval column, paired with a green border and a -2px offset.
- **Dialog** (`box-shadow: 0 30px 80px -30px rgba(0,0,0,0.7)`): the full-diagram viewer over a 72% near-black backdrop.
- **Token** (`box-shadow: 0 1px 3px rgba(0,0,0,0.5)`): the dot travelling along the flow track.

### Named Rules
**The Flat-By-Default Rule.** Panels and cards are flat at rest. A shadow means "this is an object placed on the page" (a board, a dialog, a lifted card), never generic emphasis.

## Shapes

Gently rounded rectangles in a nested scale: 10px on outer containers (cards, diagram frames, buttons, dialog), 8px on elements inside them (chain nodes, board cards, the tab rail, loop outlines), 6px on small controls (tabs, chips, tool buttons), full pills for status chips and badges. Circles carry meaning: avatar, language dots, flow nodes, timeline dots. The one exception is the approval gate, a 5px-rounded square rotated 45 degrees and 8px larger than the other nodes.

Lines are 1px hairlines for borders and dividers and 2px for structural connectors (flow track, timeline spine, chain edges). Dashed lines mark the non-default path: the feedback loop, branches inside a stage, and the last, open-ended chain edge. Arrowheads are small CSS border triangles in the connector's color.

## Components

### Buttons
Quiet and compact; they lift slightly rather than glow.
- **Shape:** gently rounded (10px), 1px border, 600 weight at 0.95rem.
- **Primary:** Signal Blue fill, white text, padding 0.55rem 1.1rem.
- **Ghost:** transparent with a hairline border and ink text; used for GitHub, contact and the nav CV download.
- **Hover / Focus:** translateY(-1px) over 0.15s. In the featured section, focus is a 2px Signal Blue Bright outline offset 2-3px.
- **Text action:** inline buttons such as "view full diagram" are underlined Signal Blue Bright text with a 40% underline that turns solid on hover.

### Chips
- **Repository chip:** mono 0.75rem, Canvas Recessed fill, hairline border, 6px radius, Signal Blue Bright text; hover turns text to ink and border to blue.
- **Sub-repo chip** (project cards): same shape in sans 0.8rem with muted text.
- **Status chip / badge:** pill, 0.66-0.7rem, 600 weight; neutral (recessed fill, hairline, muted) or gate (green wash, no border, green text).

### Cards / Containers
- **Corner Style:** 10px outer, 8px inner.
- **Background:** Surface for cards; Canvas Recessed for diagram frames.
- **Shadow Strategy:** flat; see Elevation & Depth.
- **Border:** 1px hairline; Signal Blue for the featured or key item and on hover.
- **Internal Padding:** 1.25rem on project cards, 0.75-1.1rem on diagram frames, 0.55-0.8rem on inner nodes.

### Navigation
Sticky header on 85% Canvas with an 8px backdrop blur and a hairline bottom border. The "KD" monogram is 700 at 1.1rem; links are muted 0.95rem text that turns ink on hover. Below 720px the links collapse behind a three-bar toggle that animates into an X; the CV ghost button stays visible.

### Segmented Tabs
A pill-like rail (Canvas fill, hairline, 8px radius, 0.25rem padding) holding 6px-radius tabs in 600 label type. The selected tab takes Surface fill, a hairline border and ink text; others are muted and brighten on hover. Below 880px the rail stretches full width and tabs share it equally.

### Pipeline Flow (signature)
A Canvas Recessed frame holding seven stages on an equal grid. Each stage has a 14px round node (2px Signal Blue ring on the recessed fill), a name (0.92rem), a muted description (0.8rem) and an optional blue note (0.72rem, 600). A 2px hairline track runs between the first and last node centers; when live, a 10px blue token travels it on a 9s cycle and pauses at the gate, which pulses green and fills before the token continues. Below the stages a dashed, open-topped loop with an arrowhead marks the feedback path back to classification. Under reduced motion the animation stops and the gate is shown filled. Below 880px the flow becomes a vertical list with a 2px connector line.

### Service Chain
A recessed frame with a vertical sequence of Surface nodes (8px radius) naming services in mono, joined by 2px hairline edges with a triangle arrowhead; edge labels state what passes between services (bold in Signal Blue Bright, identifiers in mono). The key node takes a blue border; the final edge is dashed with no arrowhead.

### Demo Board
A three-column kanban reproduced at small scale inside a recessed, lifted frame: muted 0.72rem column titles with tabular counts, Surface cards (8px) with 0.78rem roles and 0.7rem meta, pill chips. The approval column title and its lifted card use Gate Green.

### Diagram Viewer (dialog)
A native dialog up to 1600 x 1100px on Canvas Recessed with a 10px radius, a hairline toolbar of 2rem tool buttons (Surface fill, 6px radius, blue border on hover) and a tabular zoom readout. The stage is white because the diagram it shows is drawn on white; it is grab-to-pan. Full-screen with square corners below 640px.

### Timeline
A 2px hairline spine with 0.7rem Signal Blue dots; dates in Signal Blue Bright 0.85rem/600, roles in Title Small, descriptions in muted body at 42rem.

## Do's and Don'ts

### Do:
- **Do** take every color from the custom properties so the light scheme follows automatically.
- **Do** layer depth as Canvas, Canvas Recessed, Surface, each with a 1px hairline.
- **Do** use the darker blue for fills and outlines and the brighter blue for text and focus rings.
- **Do** reserve Gate Green and its wash for the human-approval step.
- **Do** mark languages and technologies with a small circle in their brand color via `--dot-color`, falling back to #8b949e.
- **Do** step radii down as elements nest: 10px, 8px, 6px.
- **Do** answer hover with a 1-2px lift and a blue border, over 0.15s.
- **Do** stop animations under `prefers-reduced-motion` and show the end state.

### Don't:
- **Don't** introduce a second accent hue or use green for success or decoration.
- **Don't** set prose, headings or plain labels in monospace; mono is for identifiers only.
- **Don't** add shadows to flat cards or panels for emphasis.
