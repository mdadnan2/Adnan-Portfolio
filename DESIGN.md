---
name: Mohammad Adnan Portfolio
description: Engineering depth presented with editorial simplicity.
colors:
  near-black-charcoal: "#080A0C"
  graphite-soft: "#11151E"
  graphite: "#161B24"
  electric-violet: "#7C5CFF"
  soft-violet: "#A78BFA"
  soft-white: "#F5F5F5"
  cool-gray: "#9AA3B2"
  border-subtle: "rgba(255, 255, 255, 0.1)"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "4.2rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.2em"
rounded:
  sm: "6px"
  md: "12px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.electric-violet}"
    textColor: "{colors.near-black-charcoal}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "#D4D4D8"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    height: "44px"
  hero-button-primary:
    backgroundColor: "{colors.electric-violet}"
    textColor: "{colors.near-black-charcoal}"
    rounded: "{rounded.sm}"
    padding: "12px 18px"
    height: "48px"
  hero-button-secondary:
    backgroundColor: "rgba(255, 255, 255, 0.015)"
    textColor: "#D4D4D8"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
    height: "48px"
  project-card:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.soft-white}"
    rounded: "{rounded.md}"
  chip:
    backgroundColor: "rgba(255, 255, 255, 0.04)"
    textColor: "#D4D4D8"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  navigation:
    backgroundColor: "{colors.near-black-charcoal}"
    textColor: "{colors.soft-white}"
    height: "64px"
  navigation-desktop:
    backgroundColor: "{colors.near-black-charcoal}"
    textColor: "{colors.soft-white}"
    height: "72px"
  hero-terminal:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.soft-white}"
    rounded: "{rounded.md}"
    padding: "16px"
---

# Design System: Mohammad Adnan Portfolio

## Overview

**Creative North Star: "Engineering Casebook"**

The portfolio presents engineering work as evidence: selected projects, architecture, technical decisions, problem-solving, and outcomes lead the story. Its visual language pairs the polish of a premium portfolio with the clarity of a well-made engineering product. Precision Workbench is a supporting influence for technical detail and craftsmanship.

The interface is confident and modern, with strong typographic hierarchy, generous space, and restrained violet emphasis. Every visual element should make the work easier to understand. Interaction and surface depth stay quiet so the projects remain the focus.

**Key Characteristics:**
- Project and decision led, with technology lists in a supporting role.
- Editorial simplicity applied to technical material.
- Clear hierarchy, responsive layouts, accessible interactions, and restrained effects.

## Colors

Near-black charcoal and graphite surfaces support legible content; Electric Violet marks primary actions and key emphasis, with Soft Violet for secondary highlights.

### Primary
- **Electric Violet**: Primary actions, active states, links, and key emphasis.
- **Soft Violet**: Supporting emphasis and subtle highlights.

### Neutral
- **Near-Black Charcoal**: Main page background.
- **Graphite Soft**: Recessed surface layers and image backplates.
- **Graphite**: Cards and elevated content surfaces.
- **Soft White**: Primary text and high-priority headings.
- **Cool Gray**: Muted supporting text.
- **Subtle Border**: Fine separation between neighboring surfaces.

**The Evidence-First Accent Rule.** Violet draws attention to actions and meaningful technical emphasis; project content remains the visual focus.

## Typography

**Display Font:** Inter (system-ui, sans-serif)  
**Body Font:** Inter (system-ui, sans-serif)  
**Label/Mono Font:** JetBrains Mono (ui-monospace, monospace)

**Character:** Inter keeps project narratives and navigation direct and readable. JetBrains Mono distinguishes technical labels, metadata, and terminal-like details without turning the whole interface into code.

### Hierarchy
- **Display** (600, 4.2rem, 1.05): The hero name and first-order identity.
- **Headline** (600, up to 2.75rem, tight): Section and case-study headings.
- **Title** (600, 1.25–1.5rem): Project and capability titles.
- **Body** (400, 1rem, 1.75): Descriptions and explanatory copy.
- **Label** (500, 0.75rem, tracked, often uppercase): Eyebrows, categories, and technical metadata.

**The Two-Voice Rule.** Use Inter for reading and decision-making; reserve JetBrains Mono for labels and technical signals.

## Layout

Content sits in a centered container with a 72rem maximum width. Horizontal gutters are 20px on small screens and 32px from the `sm` breakpoint. Sections use generous vertical spacing; the hero shifts from a single column to a two-column composition at the large breakpoint. Project cards likewise move from stacked media and content to a side-by-side layout on wider screens.

The rhythm uses compact steps for component internals and wider gaps for grouping and section transitions. At narrow widths, columns stack, controls retain touch-friendly heights, and copy remains within the page gutters.

**The Case-Study Grid Rule.** Keep the narrative readable first; introduce side-by-side layouts only when the viewport can support both the project visual and its explanation.

## Elevation & Depth

Depth is restrained and layered. Fine borders and tonal graphite surfaces separate content at rest; soft shadows appear on selected panels, while accent glow is limited to interaction feedback. The system does not rely on a stack of floating cards to create hierarchy.

**The Quiet-Depth Rule.** Use surface tone and a fine border first; add a soft shadow only when it clarifies hierarchy or interaction.

## Shapes

Controls use modestly rounded corners; project panels use a slightly larger radius, while tags use a fully rounded silhouette. Borders are thin and low contrast. Media is clipped to its card, and rectangular forms keep the portfolio precise rather than playful.

**The Measured-Corner Rule.** Reserve pill shapes for chips and compact labels; keep primary surfaces softly squared.

## Components

### Buttons
- **Shape:** Compact, softly squared controls.
- **Primary:** Electric Violet fill, near-black text, and compact internal padding; the hero action has slightly more vertical room than standard actions.
- **Hover / Focus:** Subtle color feedback; the hero primary adds a restrained violet shadow and one-pixel lift. All controls retain the visible violet focus outline.
- **Secondary:** Transparent or near-transparent surface, fine border, and quieter text treatment.

### Chips
- **Style:** Fully rounded, low-contrast surface with compact text and padding.
- **State:** Informational tags for project and experience technologies; they are not primary actions.

### Cards / Containers
- **Corner Style:** Softly rounded, with larger panels using the next radius step.
- **Background:** Graphite over the near-black page surface, sometimes with a deeper media backplate.
- **Shadow Strategy:** Mostly tonal separation and fine borders; soft shadows are selective.
- **Border:** Thin white border at low opacity, with violet reserved for selected hover emphasis.
- **Internal Padding:** Content-led, commonly 24–40px in project cards.

### Navigation
- Sticky, compact header with a restrained surface shift on scroll.
- Desktop links remain understated; the mobile menu uses larger touch targets and a keyboard-managed open state.

### Hero Focus Terminal
- A compact terminal panel presents technical focus as a small, structured list. Its restrained border, graphite surface, mono labels, and violet checks make the stack legible without competing with the hero statement.

## Do's and Don'ts

### Do:
- **Do** lead project presentation with the engineering problem, decisions, architecture, and outcomes.
- **Do** use Electric Violet for primary actions and meaningful emphasis, with Soft Violet as a supporting accent.
- **Do** preserve responsive layouts, visible keyboard focus, and reduced-motion support.
- **Do** use Inter for readable narratives and JetBrains Mono for technical labels.

### Don't:
- **Don't** let decorative visuals or generic technology lists replace project evidence.
- **Don't** add flashy animation, heavy shadows, or unnecessary surface chrome.
- **Don't** rely on color alone for hierarchy or interaction state.
