---
name: Hope Society Pakistan
description: A civic, monument-inspired design system for a youth-led federation — Federal Navy authority with Monument Gold ceremonial accents.
colors:
  federal-navy: "#0B2457"
  monument-blue: "#1D4D9F"
  monument-gold: "#F6C232"
  monument-gold-hi: "#FFD24D"
  ink: "#121933"
  text: "#3E4560"
  muted: "#5A6178"
  faint: "#8A90A2"
  sand: "#F4F3EE"
  sand-deep: "#E9E7E0"
  mist: "#EEF1F8"
  line: "rgba(18, 25, 51, .12)"
  line-strong: "rgba(18, 25, 51, .14)"
  error: "#C2361C"
typography:
  display:
    fontFamily: "'Big Shoulders Display Variable', 'Big Shoulders Display', 'Arial Narrow', sans-serif"
    fontWeight: 900
    letterSpacing: "0em"
    lineHeight: 0.88
  body:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontWeight: 500
    lineHeight: 1.65
  eyebrow:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.18em"
rounded:
  sm: "14px"
  md: "20px"
  lg: "24px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(72px, 9vw, 120px)"
components:
  button-primary:
    backgroundColor: "{colors.monument-gold}"
    textColor: "{colors.federal-navy}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-primary-hover:
    backgroundColor: "{colors.monument-gold-hi}"
    textColor: "{colors.federal-navy}"
    rounded: "{rounded.pill}"
  button-navy:
    backgroundColor: "{colors.federal-navy}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.federal-navy}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.lg}"
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "54px"
---

# Design System: Hope Society Pakistan

## Overview

**Creative North Star: "The National Monument"**

This is a civic, monumental identity for a youth-led federation that wants to be taken as seriously as the institutions it hopes to stand beside. Federal Navy is the architecture — the deep, authoritative backdrop of the header, footer, and hero sections, the color of a government seal rather than a corporate brand. Monument Gold is the ceremony laid over it: CTAs, accents, pull-quote underlines, and the repeating conic-gradient "rays" bursts that read as sunburst/medal insignia rather than decoration for its own sake. The pairing of a huge, condensed, uppercase display face against a calm humanist body face does the same job in type that navy-and-gold does in color: one register for declaration, one for explanation.

The mood is confident, civic, and youthful at once — formal enough to read as legitimate to donors, partner institutions, and the press, but animated by oversized condensed headlines, warm gold accents, and scroll-reveal motion that keep it from tipping into bureaucratic stiffness. The system explicitly avoids the generic NGO/corporate-template look: no blue-gradient hero banners, no interchangeable stock-photo collages, no flag-color kitsch. Every monumental gesture (arches, rays, the roadmap/milestone timeline) is built from the system's own two-color vocabulary, not borrowed off-the-shelf imagery.

**Key Characteristics:**
- Navy-and-gold civic palette with almost no third color
- Oversized, condensed, uppercase display type set against a quiet, readable body face
- Flat color blocking at rest; shadows and lift appear only as a response to interaction
- Arch-shaped (pill-top, rounded-bottom) photo frames and conic-gradient "rays" as the system's signature monumental motifs
- Fully pill-shaped buttons and large soft-rounded cards — rounded and assured, never sharp-cornered or corporate

## Colors

A two-color civic palette — navy for institutional authority, gold for ceremony — kept deliberately narrow so neither value gets diluted into decoration.

### Primary
- **Federal Navy** (`#0B2457`): the system's institutional color. Header/footer backgrounds, hero section backgrounds, primary headline color on light surfaces, `btn-navy`, focus/active nav states.
- **Monument Blue** (`#1D4D9F`): a lighter working tint of navy. Body link color, eyebrow labels on light backgrounds, hover state for navy buttons, nav hover highlight text.

### Secondary
- **Monument Gold** (`#F6C232`): the ceremonial accent. Primary CTA buttons, the conic-gradient "rays" bursts, pill-tags, underline accents on quotes/links, eyebrow labels on dark (navy) backgrounds.
- **Monument Gold, High** (`#FFD24D`): gold's hover/lit state only — never used at rest.

### Neutral
- **Ink** (`#121933`): default body text color on white.
- **Text** (`#3E4560`): the `.body` paragraph color — slightly softer than Ink for long-form reading.
- **Muted** (`#5A6178`) / **Faint** (`#8A90A2`): secondary text, captions, placeholder text, de-emphasized labels.
- **Sand** (`#F4F3EE`) / **Sand, Deep** (`#E9E7E0`): warm off-white section backgrounds that break up long white stretches without introducing a third hue.
- **Mist** (`#EEF1F8`): cool-tinted hover background for nav items, distinct from Sand's warmth.
- **Line** (`rgba(18,25,51,.12)`) / **Line, Strong** (`rgba(18,25,51,.14)`): hairline borders and dividers, always derived from Ink at low opacity rather than a separate gray.
- **Error** (`#C2361C`): form validation only.

### Named Rules
**The Two-Color Rule.** Every screen is built from Federal Navy and Monument Gold plus neutral sand/white/ink. No third brand hue is introduced; when a section needs variety, vary value and tint of navy/gold, or lean on photography, not a new color.

**The Gold Is Rare Rule.** Gold marks the single most important action or accent on a given view (one primary CTA, one eyebrow, one underline) — it is never used as a large background fill outside the footer's membership CTA block, where its rarity elsewhere is what makes that one moment land.

## Typography

**Display Font:** Big Shoulders Display Variable (with Arial Narrow, sans-serif fallback)
**Body Font:** Hanken Grotesk (with system-ui fallback)

**Character:** A condensed, heavyweight, uppercase display face reads as carved/monumental — headlines behave like inscriptions, not like soft marketing copy — set against a humanist, highly legible body face that keeps paragraphs calm and readable. The contrast between the two is the system's primary typographic device.

### Hierarchy
- **Display / H1** (900 weight, `clamp(56px, 9vw, 140px)`, line-height .84, uppercase, letter-spacing -.01em): hero headlines only, one per page.
- **H2** (900 weight, `clamp(40px, 5vw, 68px)` to `clamp(44px, 6vw, 88px)` for the extra-large variant, line-height .88–1): section headings.
- **Lede** (400–500 weight, `clamp(17px, 1.5vw, 20px)`, line-height 1.55): the one-paragraph intro directly under a hero headline.
- **Body** (500 weight, 17px, line-height 1.65): paragraph copy, color `{colors.text}`, comfortable for long-form reading.
- **Eyebrow / Label** (700 weight, 12px, letter-spacing .18em, uppercase): section labels and breadcrumb-style tags, in Monument Blue on light backgrounds or Monument Gold on dark.

### Named Rules
**The Inscription Rule.** Display type is always uppercase and always set at a size that reads as a headline carved into a surface, not as enlarged body copy — never use the display face below section-heading scale.

## Layout

A centered `1320px` max-width container (`.wrap`) with a responsive gutter (`clamp(20px, 4vw, 56px)`) is the spatial backbone of every page. Section vertical rhythm is driven by one token, `--sec` (`clamp(72px, 9vw, 120px)`), applied as top/bottom padding so section density stays consistent across the whole site regardless of content. Grids are auto-fitting (`repeat(auto-fit, minmax(min(100%, var(--min, 300px)), 1fr))`) rather than fixed-column, so card/feature grids reflow naturally from desktop multi-column down to single-column mobile without separate breakpoint rules. The primary navigation collapses from a full horizontal bar with hover/focus dropdown megamenus to a full-screen mobile panel at `1060px`.

## Elevation & Depth

Flat by default: most surfaces are plain color blocks (navy, sand, white) with no shadow at rest, and depth is reserved for interaction and for the one persistent chrome element that must float above content — the sticky header, which uses a translucent, blurred background (`rgba(255,255,255,.88)` + `backdrop-filter: blur(14px)`) to stay legible over whatever scrolls beneath it. Cards lift on hover (`translateY(-5px)` plus a soft navy-tinted shadow) and nav dropdown menus cast a diffuse shadow only while open. Depth is always a response to state, never a resting decoration.

### Shadow Vocabulary
- **Dropdown/menu shadow** (`box-shadow: 0 24px 60px rgba(11,36,87,.18)`): nav megamenus and other floating panels.
- **Card hover lift** (`transform: translateY(-5px)` via `.lift`): the only shadow-adjacent treatment on cards, paired with the ambient card background rather than an explicit box-shadow.
- **Roadmap card shadow** (`box-shadow: 0 14px 34px rgba(11,36,87,.08)`, intensifying to `0 22px 44px rgba(11,36,87,.18)` on hover): milestone timeline cards specifically.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadow, blur, and lift appear only as a direct response to scroll position (sticky header) or user interaction (hover, open state) — never as ambient styling on a static block.

## Shapes

Two silhouettes carry the whole system. **Pills** (`border-radius: 999px`) are used everywhere a shape implies an action or a toggle: every button, the segmented control, chip/tag filters, the pill-tag label. **Soft rounded rectangles** (`18–28px` radius, `.card` at `24px`) are used everywhere a shape implies content: cards, the input field radius (`14px`, slightly tighter than cards), roadmap timeline cards (`20px`). The system's one signature hybrid shape is the **arch** (`border-radius: 999px 999px 24px 24px`) — a pill top merging into a rounded-rectangle bottom — used specifically for feature photography in heroes, evoking monument/archway silhouettes rather than a generic rounded photo crop.

## Components

Rounded and assured throughout: buttons are always fully pill-shaped, cards and inputs are always generously rounded, and nothing in the system uses a sharp or square corner.

### Buttons
- **Shape:** full pill (`border-radius: 999px`), minimum height 48px, 15px/26px padding.
- **Primary (`btn-gold`):** Monument Gold background, Federal Navy text — the single highest-emphasis action on a view.
- **Navy (`btn-navy`):** Federal Navy background, white text — secondary-strong emphasis, used for "Join the next drive"-class actions alongside a gold primary.
- **Outline (`btn-outline` / `btn-outline-light`):** transparent background, navy (or white-on-dark) border and text; fills solid navy on hover.
- **Hover / Focus:** background brightens (gold → gold-hi, navy → monument blue) rather than changing shape; focus-visible gets a 3px gold outline system-wide, independent of button color.
- **Small variant (`btn-sm`):** 11px/18px padding, 14px type, 42px min-height, for secondary in-page actions (e.g. "Meet the leadership").

### Chips / Segmented Controls
- **Style:** pill-shaped, transparent or white background at rest, 1.5px border in `{colors.line-strong}`.
- **Selected state (`aria-pressed="true"`):** solid Federal Navy fill, white text — the same "fills with navy" language as active nav links.
- **Hover (unselected):** inset navy ring (`box-shadow: inset 0 0 0 1.5px var(--navy)`), no fill change.

### Cards / Containers
- **Corner Style:** 24px radius (`.card`), 20px on roadmap/timeline cards.
- **Background:** white on sand/light sections; the footer's membership CTA box is the one place a card sits on solid Monument Gold.
- **Shadow Strategy:** none at rest; see Elevation & Depth for hover/floating treatments.
- **Border:** roadmap cards and chips use a 1.5px hairline border in `{colors.line}` / `{colors.line-strong}`; plain content cards typically use none, relying on background contrast instead.

### Inputs / Fields
- **Style:** white background, 1.5px border in `{colors.line-strong}`, 14px radius, 54px height, 16px horizontal padding.
- **Focus:** browser-native focus ring recolored to Monument Blue via `outline-color`.
- **Error:** border and background shift to the error red family (`border-color: var(--error)`, background `#FDF3F1`); the error message row only renders when the field is marked invalid.

### Navigation
- **Style:** sticky, translucent-blurred white bar; top-level links are pill-shaped on hover/active (mist background, or solid navy when the section is active); dropdown "megamenus" present each sub-page as a bold label + one-line description inside a white rounded panel with its own shadow.
- **Mobile:** the desktop bar collapses below 1060px into a full-screen white panel with oversized uppercase display-font links grouped by section, triggered by a circular hamburger button.

### Rays (signature motif)
A repeating `conic-gradient` burst (alternating a tinted color with transparent at a tight angle step, e.g. `.8deg`/`.9deg`), radially masked so it fades in from a ring rather than filling a hard-edged circle. Used once per hero/CTA-heavy section, positioned off-canvas-bleeding at a section corner — never centered, never more than one per section — to suggest ceremonial light/medal insignia without becoming a repeated background pattern.

## Do's and Don'ts

### Do:
- **Do** keep every screen built from Federal Navy + Monument Gold + the sand/white/ink neutrals; introduce variety through tint, photography, or layout, not a new hue.
- **Do** use the arch shape (`999px 999px 24px 24px`) specifically for feature/hero photography, and reserve plain rounded rectangles for everything else.
- **Do** let gold mark exactly one high-emphasis element per view (one primary CTA, one eyebrow, one underline accent).
- **Do** keep shadows and lift as a response to state (hover, sticky scroll, open menu) — flat at rest everywhere else.
- **Do** use the condensed uppercase display face only at headline/heading scale; body copy always stays in Hanken Grotesk.

### Don't:
- **Don't** introduce a generic corporate blue-gradient hero treatment, stock-photo collage, or flag-color kitsch — the system's civic identity comes from its own navy/gold/type vocabulary, not borrowed NGO-template imagery.
- **Don't** use sharp or square corners anywhere in buttons, cards, chips, or inputs; the "rounded and assured" character is load-bearing, not incidental.
- **Don't** place more than one "rays" conic-gradient burst in a single section, and never center it — it is a corner/edge ceremonial accent, not a repeating background texture.
- **Don't** use Monument Gold as a large background fill outside the footer membership CTA block; everywhere else it is text, an accent, or a button fill.
