# XTYNCT design system — brand dark

This file defines the official color palette and UI role mapping for the XTYNCT gaming brand. Use it as context whenever building UI, components, pages, or stylesheets for this project.

---

## Brand identity

- **Brand:** XTYNCT
- **Category:** Gaming
- **Visual style:** Cyberpunk / dark tech
- **Theme:** Dark-only. Never use light mode.

---

## Core palette

| Name | Hex | Description |
|---|---|---|
| `--color-base` | `#0a0d1a` | Deepest background. Page canvas. |
| `--color-surface` | `#0f1535` | Card and panel background. |
| `--color-border` | `#1a2050` | Dividers, borders, hairlines. |
| `--color-indigo` | `#111c6e` | Deep electric indigo. Nav accents, active states. |
| `--color-primary` | `#5234c9` | Primary brand violet. Buttons, links, focus rings. |
| `--color-accent` | `#c44fc4` | Magenta accent. Tags, hover states, highlights. |
| `--color-muted` | `#6a7aaa` | Muted text, secondary icons, placeholders. |
| `--color-text` | `#e8e0ff` | Default body text. |
| `--color-white` | `#ffffff` | Headlines and high-emphasis text. |

---

## UI role mapping

### Backgrounds

| Role | Token | Hex | Usage |
|---|---|---|---|
| Page background | `--color-base` | `#0a0d1a` | Root `<body>` background |
| Card / panel | `--color-surface` | `#0f1535` | All card, modal, sidebar surfaces |
| Elevated panel | `#12183f` | — | Hover state on cards (one step lighter than surface) |

### Borders & dividers

| Role | Token | Hex | Usage |
|---|---|---|---|
| Default border | `--color-border` | `#1a2050` | All `border` and `outline` values |
| Strong border | `#2a3070` | — | Focused inputs, selected states |

### Typography

| Role | Token | Hex | Usage |
|---|---|---|---|
| Headline | `--color-white` | `#ffffff` | H1, H2, hero text |
| Body text | `--color-text` | `#e8e0ff` | Paragraphs, descriptions |
| Muted / secondary | `--color-muted` | `#6a7aaa` | Nav links, captions, metadata |
| Placeholder | `#3a4a7a` | — | Input placeholder text |

### Interactive elements

| Role | Token | Hex | Usage |
|---|---|---|---|
| Primary button bg | `--color-primary` | `#5234c9` | Main CTA — "Play now", "Sign up" |
| Primary button text | `--color-white` | `#ffffff` | Text on primary button |
| Primary hover | `#6244d9` | — | Primary button hover state |
| Accent button border | `--color-accent` | `#c44fc4` | Ghost/secondary button border + text |
| Accent hover bg | `#1a0a1a` | — | Ghost button hover fill |
| Link / text link | `--color-primary` | `#5234c9` | Inline links |
| Link hover | `--color-accent` | `#c44fc4` | Inline link hover |
| Focus ring | `#5234c9` | — | Keyboard focus outline |

### Badges & tags

| Role | Hex (bg) | Hex (text) | Usage |
|---|---|---|---|
| Primary tag | `#1a1040` | `#a78bfa` | Feature labels, categories |
| Accent tag | `#2a0a2a` | `#e879f9` | Promo, new, featured |
| Muted tag | `#0f1535` | `#6a7aaa` | Default label, inactive |

---

## Game state / HUD colors

These are semantic status colors for in-game UI, stats, and notifications. Always use on dark backgrounds only.

| State | Hex (text/icon) | Hex (bg tint) | Hex (border) | Usage |
|---|---|---|---|---|
| Victory / success | `#4ade80` | `#0f2a0f` | `#1a4a1a` | Win screen, positive stats, online status |
| Warning / low HP | `#fb923c` | `#2a1505` | `#4a2a08` | Low resources, time running out |
| Danger / eliminated | `#f87171` | `#2a0808` | `#4a1010` | Death, errors, critical alerts |
| Legendary / special | `#a78bfa` | `#1a1040` | `#2a2060` | Rare items, legendary rank, special events |

---

## CSS custom properties — ready to paste

```css
:root {
  /* Core palette */
  --color-base: #0a0d1a;
  --color-surface: #0f1535;
  --color-border: #1a2050;
  --color-indigo: #111c6e;
  --color-primary: #5234c9;
  --color-accent: #c44fc4;
  --color-muted: #6a7aaa;
  --color-text: #e8e0ff;
  --color-white: #ffffff;

  /* Game state */
  --color-success: #4ade80;
  --color-success-bg: #0f2a0f;
  --color-warning: #fb923c;
  --color-warning-bg: #2a1505;
  --color-danger: #f87171;
  --color-danger-bg: #2a0808;
  --color-legendary: #a78bfa;
  --color-legendary-bg: #1a1040;
}
```

---

## Tailwind config — extend colors

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        xtynct: {
          base:      '#0a0d1a',
          surface:   '#0f1535',
          border:    '#1a2050',
          indigo:    '#111c6e',
          primary:   '#5234c9',
          accent:    '#c44fc4',
          muted:     '#6a7aaa',
          text:      '#e8e0ff',
          white:     '#ffffff',
          success:   '#4ade80',
          warning:   '#fb923c',
          danger:    '#f87171',
          legendary: '#a78bfa',
        },
      },
    },
  },
}
```

---

## Usage rules for AI

When building any UI for XTYNCT, follow these rules:

1. **Always dark.** Background is always `#0a0d1a`. Never use white or light-mode backgrounds.
2. **Two brand colors, distinct jobs.** Violet `#5234c9` = primary actions. Magenta `#c44fc4` = accent, highlights, hover. Never swap them.
3. **Three surface levels.** Page (`#0a0d1a`) → Card (`#0f1535`) → Elevated (`#12183f`). Do not use more than three depth levels.
4. **Border color is always `#1a2050`.** Not gray, not black. Never `border: 1px solid rgba(255,255,255,0.1)` — use the token.
5. **Body text is `#e8e0ff`, not white.** Pure white (#ffffff) is reserved for headings and high-emphasis labels only.
6. **Game states are semantic.** Green = good, orange = caution, red = bad, purple = special/legendary. Never use them decoratively.
7. **No gradients on UI chrome.** Gradients are allowed only on hero images or decorative backgrounds, never on buttons, cards, or text.
8. **Magenta `#c44fc4` must be used sparingly.** One or two elements per view maximum. It loses impact if overused.
