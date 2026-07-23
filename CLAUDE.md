# CLAUDE.md
@AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Genesis** — An editorial precision interface for a community platform where developers discover, share, and download design system files. The aesthetic is quietly confident: bold display typography, generous spacing, and gallery-frame card surfaces. Professional and modern without being sterile.

This repository currently contains only the **design specification** (`genesis-DESIGN.md`). There is no implementation code yet — this is a greenfield design spec waiting for implementation.

---

## Design System Reference

All design decisions are documented in **`genesis-DESIGN.md`**. Key highlights:

### Colors
| Role | Hex | Usage |
|------|-----|-------|
| Primary | `#6366F1` | CTAs, active states, links, focus rings |
| Primary Hover | `#4F46E5` | Hover on primary |
| Secondary (Brand) | `#20970B` | Homepage DESIGN.md highlight only |
| Background | `#FAFAFA` | Page background |
| Surface | `#FFFFFF` | Cards, panels, modals |
| Text Primary | `#0A0A0A` | Headings, body |
| Text Secondary | `#6B6B6B` | Metadata, descriptions |
| Border | `#E8E8EC` | Borders, dividers |
| Success | `#10B981` | Published, success states |
| Warning | `#F59E0B` | Pending, warnings |
| Error | `#EF4444` | Errors, destructive actions |

### Typography
- **Display/Headings**: General Sans (Fontshare) — bold, tight tracking (`-0.03em` to `-0.04em`)
- **Body/UI**: DM Sans (Google Fonts) — regular/medium
- **Code/CLI**: JetBrains Mono (Google Fonts)

**Type Scale**: Display 72px → Headline 60px → Section 32px → Subhead 24px → Body 15px → Small 13px → Caption 12px → Overline 11px uppercase

### Spacing & Layout
- **Base unit**: 4px — scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96
- **Container**: max-width 1280px, 24px horizontal padding
- **Section spacing**: 32px mobile / 48px tablet / 64px desktop
- **Card grid gap**: 20–24px

### Border Radius
- 4px: tags, chips, badges, inline code
- 6px: buttons, inputs, selects
- 8px: metadata cards, dropdowns, panels
- 12px: kit preview cards, search bar, featured sections
- 9999px: avatars, status dots, pill badges

### Elevation
- Cards: flat with 1px border, hover → `-2px` lift + `0 8px 30px rgba(0,0,0,0.08)`
- Primary buttons hover: `-1px` lift + tinted glow `0 4px 12px rgba(99,102,241,0.35)`
- Nav: backdrop-blur, no shadow
- Focus: 3px indigo ring `0 0 0 3px rgba(99,102,241,0.12)`
- Dropdowns/popovers: shadow-lg

### Components (key specs)
- **Buttons**: Primary (indigo fill), Secondary (transparent + border), Ghost (text only), Destructive (red text + border). Sizes: 32/38/44px. Hover: `-1px` translate.
- **Cards**: White surface, 1px border, 12px radius, overflow hidden. Kit preview: 200px image area + content (name, author avatar, stats). Hover: +2px lift, deeper shadow. 200ms transition.
- **Inputs**: 1px border, surface bg, 6px radius, 10px×14px padding, 14px font. Focus: indigo border + 3px ring. Error: red border.
- **Chips/Tags**: Pill shape, gray-100 bg, gray-600 text, 4×12 padding, 12px. Active: indigo/white. Status chips: semantic colors.
- **Lists**: Stacked rows, 1px dividers, flex space-between, 12×16 padding. Hover: subtle bg.
- **Nav**: Sticky top, 56px, backdrop-blur, 1px bottom border. Logo left, links center (desktop) / drawer (mobile), avatar dropdown right.
- **Search**: Global ⌘K, rounded-xl bar with magnifier + shortcut badge.

### Do's & Don'ts (Critical)
- ✅ Indigo **only** for interactive elements — never decoration/static text
- ✅ 4px spacing grid for all padding/margins/gaps
- ✅ General Sans for headings, DM Sans for body — never swap
- ✅ 12px radius on kit cards, 6px on buttons/inputs — don't mix
- ✅ Test contrast in both light/dark modes
- ❌ No pure `#000`/`#FFF` for text — use palette values
- ❌ No decorative gradients/illustrations (only interactive dot grid)
- ❌ No shadows on static elements — reserve for hover/focus
- ❌ Max 2 font weights per screen
- ❌ Max 1 primary (filled indigo) button per view section

---

## Project Structure (Current)

```
vibeCode/
├── .idea/                 # IntelliJ IDEA project config (Java module)
├── genesis-DESIGN.md      # Complete design specification
└── CLAUDE.md              # This file
```

> **Note**: The `.idea/` folder suggests this was set up as an IntelliJ/Java project, but the design spec describes a web frontend. The implementation stack has not been decided.

---

## Development Commands (Not Yet Configured)

> **No build/lint/test commands exist yet** — this is a design spec only. When implementation begins, add commands here for:
- `npm run dev` / `npm run build` / `npm run test` (or equivalent)
- Linting/formatting commands
- Single test execution
- Any project-specific scripts

---

## Implementation Guidance for Future Work

When implementation begins:

1. **Choose a stack** — The design spec is framework-agnostic. Recommended: React/Next.js + TypeScript + Tailwind CSS (design tokens map cleanly), or Vue/Nuxt, or vanilla TS + Vite.

2. **Extract design tokens first** — Convert `genesis-DESIGN.md` colors, spacing, typography, radius, shadows into a token system (Tailwind config, CSS custom properties, or design token JSON).

3. **Build component library** — Implement the component specs (buttons, cards, inputs, chips, lists, nav, search, tooltips) as reusable components with the exact specs from the design doc.

4. **Enforce Do's/Don'ts** — Consider ESLint rules or Stylelint to enforce: indigo-only-for-interactive, 4px spacing grid, font weight limits, radius consistency.

5. **Implement the dot grid** — The only decorative element mentioned ("interactive dot grid") — plan this as a background canvas/WebGL component.

6. **Plan dark mode** — Design doc requires testing both modes; define dark-mode tokens upfront.

---

## Reference Files

- **`genesis-DESIGN.md`** — Single source of truth for all design decisions. Read this before implementing any UI.
