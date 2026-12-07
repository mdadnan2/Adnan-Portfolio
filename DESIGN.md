---
name: Mohammad Adnan Portfolio
description: Engineering casebook in an editorial, industrial-minimal portfolio format.
colors:
  carbon: "#151614"
  carbon-surface: "#29291F"
  amber: "#E8B64E"
  paper: "#F5F4EF"
  paper-surface: "#FFFFFF"
  ink: "#29291F"
typography:
  display:
    fontFamily: "DM Serif Display, Georgia, serif"
    fontSize: "clamp(3.5rem, 7vw, 6.75rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "DM Serif Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 4vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  navigation:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 500
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  3xl: "48px"
components:
  navigation:
    backgroundColor: "{colors.carbon}"
    height: "80px desktop / 72px mobile"
  primary-action:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    height: "48px"
  section-row:
    border: "1px solid currentColor at 14% opacity"
    surface: "transparent"
---

# Design System: Mohammad Adnan Portfolio

## Overview

**Creative North Star: Engineering Casebook**

The portfolio adapts the actual Yusuf Jameel reference structure: a narrow top bar, split identity hero, compact facts and actions, a separator-led list of selected work, career and background sections, a direct contact invitation, and a restrained identity-and-social footer. The content, projects, and facts remain Mohammad Adnan's. No reference identity or imagery is reused.

The visual world is **Carbon + Amber**, with industrial minimalism and a developer-focused editorial character. A high-contrast serif carries the personal identity and major headings; a readable sans serif carries descriptions, navigation, and controls. Open space and thin separators establish structure. Amber is reserved for important actions, links, and active states.

## Color system

Dark is the default, using Carbon `#151614`, Surface `#29291F`, Amber `#E8B64E`, and primary text `#F4F2EC`. Light uses Background `#F5F4EF`, Surface `#FFFFFF`, Accent `#986B16`, and primary text `#29291F`. Both themes define body, muted, border, and focus tokens independently. Amber actions use dark ink text. The light accent is darkened for readable text contrast.

The theme menu supports Light, Dark, and System. System follows `prefers-color-scheme`; an explicit choice persists locally. An early document script applies the saved theme before the first paint.

## Typography

DM Serif Display is the display voice: large, compact, and high contrast, matching the reference's identity-led hero and editorial section titles. Inter carries body copy, labels, and controls. Display headings do not use uppercase eyebrows or monospace decoration. Project categories and technical stacks use normal readable sans-serif text.

At a 1600px desktop viewport, the name caps at 108px, section titles are 56px, the role is 24px, and hero copy is about 27px with roughly 44px leading. Supporting hero facts are 16–18px. Navigation uses an 18px brand and 17px links. Mobile and tablet sizes scale fluidly with `clamp()`.

## Layout

The header is approximately 80px high on desktop and 72px on mobile. Its centered navigation rail follows the reference's compact width; the wide content container uses 80px horizontal padding. Desktop navigation sits between the identity mark and a 50px appearance control; mobile retains the identity, compact theme control, and an accessible menu button. The hero is a two-column composition on wide screens, with a slightly wider text column and an undistorted, viewBox-scaled engineering diagram. It places identity, summary, factual experience/location details, actions, and social links beside the diagram because the project contains no approved portrait asset. Tablet and mobile stack the hero content without hiding actions.

Featured projects are open rows separated by fine rules rather than repeated dashboard cards. Each row keeps the project name, ownership, category, concise description, technologies, and case-study/source links findable. Work, GitHub, and case-study routes reuse the same content width, typography, theme tokens, separators, and focus treatment. The `/work` catalogue groups projects by ownership; `/github` remains a curated public repository index.

## Components and interaction

Controls are compact, softly squared, and at least 44px high. The theme control exposes three named options and indicates the selected mode. Mobile navigation is keyboard-operable and closes after a destination is selected. All links retain visible focus states. Hover feedback uses a brief color change or underline; reduced-motion preferences are respected. Text selection, caret, browser canvas, and scrollbar follow the active theme.

## Content rules

Project facts, ownership, links, and case-study routes come from the portfolio data. Illustrative UI artwork is labeled as illustrative where needed. No unsupported metrics, security assurances, demo URLs, or capabilities are presented. MediConnect describes service booking, UPI proof submission, and administrative verification. LeadFlow links only to the repository URL specified by the owner and avoids claims about authentication, guaranteed email discovery, or scheduled automation.
