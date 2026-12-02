# SDP Design System

Visual rules for the Sachak Data Platform website. The goal is a calm, consistent, enterprise look:
the same color, motion and icon decisions on every page.

**Source of truth:** [`assets/css/tokens.css`](../assets/css/tokens.css). It is loaded before every other stylesheet.
All tokens use the `--sdp-` prefix.

---

## 1. Principles

1. **Tokens, not values.** Write `var(--sdp-brand)`, not `#635BFF`. If no token fits, add one to `tokens.css`.
2. **Color carries meaning.** Brand indigo marks actions and active states. The accent cyan is a data highlight, used sparingly. The status colors mean status and nothing else.
3. **Motion confirms, never decorates.** Animate in response to the user (hover, open, reveal). Avoid continuous motion, except the logo marquee and the subtle hero float.
4. **One icon language.** Outline icons on a 24px grid with stroke width 2.

---

## 2. Color

### Brand

| Token | Value | Use |
|---|---|---|
| `--sdp-brand` | `#635BFF` | Primary buttons, links, active nav, focus |
| `--sdp-brand-strong` | `#4F46E5` | Hover / pressed state of brand elements |
| `--sdp-brand-soft` | `#EEF2FF` | Tinted backgrounds, chips |
| `--sdp-brand-muted` | `#A5B4FC` | Brand-colored text on dark surfaces |
| `--sdp-navy` | `#0A2540` | Headings, deep hero surfaces |
| `--sdp-accent` | `#00C6FF` | Data highlights, gradient end-stop |
| `--sdp-gradient-brand` | indigo → cyan | Indicators, progress, hero accents |

### Neutrals: slate scale

`--sdp-slate-50` … `--sdp-slate-900`, plus `--sdp-ink-950` (`#070B14`, the dark-mode page background).
These are the only grays. Do not reintroduce the warm Tailwind "gray" values (`#6b7280`, `#1f2937` …).

### Semantic (switch automatically in dark mode)

Prefer these over raw slate steps for page-level surfaces and text:

| Token | Light | Dark |
|---|---|---|
| `--sdp-bg` | white | `#070B14` |
| `--sdp-bg-soft` | slate-50 | `#0B1220` |
| `--sdp-surface` | white | `#111827` |
| `--sdp-text` | slate-800 | `#E2E8F0` |
| `--sdp-text-strong` | navy | white |
| `--sdp-text-body` | slate-600 | slate-300 |
| `--sdp-text-muted` | slate-500 | slate-400 |
| `--sdp-border` | slate-200 | white @ 8% |

Muted text meets WCAG AA contrast (≥ 4.5:1) in both themes.
Do not lighten it further.

### Status

`--sdp-success`, `--sdp-warning`, `--sdp-danger`, `--sdp-info`. Use them only for status: form errors, toasts, badges.

### Categorical (data series and topics)

The order is fixed, so a color means the same thing everywhere:

| Token | Color | Meaning |
|---|---|---|
| `--sdp-cat-1` | Indigo | Data Engineering · Ingestion |
| `--sdp-cat-2` | Sky | Architecture · Big Data · Processing |
| `--sdp-cat-3` | Violet | AI & ML |
| `--sdp-cat-4` | Emerald | Analytics · BI · Action |

These colors appear in the blog category dots and covers, and in the use-case architecture layers.
Never use a categorical color to mean status.

---

## 3. Motion

| Token | Value | Use |
|---|---|---|
| `--sdp-dur-fast` | 150ms | Color, small hover feedback |
| `--sdp-dur-base` | 240ms | Most hover and state transitions |
| `--sdp-dur-slow` | 400ms | Panels, drawers, modals, image zoom |
| `--sdp-dur-reveal` | 600ms | Scroll reveal, page-load sweep |
| `--sdp-ease` | `cubic-bezier(0.2, 0, 0, 1)` | Default |
| `--sdp-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Elements entering |
| `--sdp-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Elements leaving |
| `--sdp-lift-sm` | -2px | Hover lift: buttons, chips |
| `--sdp-lift-md` | -4px | Hover lift: cards |

```css
.card {
  transition: transform var(--sdp-dur-base) var(--sdp-ease),
              box-shadow var(--sdp-dur-base) var(--sdp-ease);
}
.card:hover {
  transform: translateY(var(--sdp-lift-md));
  box-shadow: var(--sdp-shadow-md);
}
```

**Rules**

- No springs or overshoot. No perpetual bobbing on content cards.
- Name the properties you transition rather than using `all`.
- Do not use `animation-fill-mode: forwards` on animations that set `transform`. It overrides `:hover` transforms. Use `backwards`, and set the end state on the element itself (see `.reveal.show`).
- **Scroll reveal:** `main.js` adds `.reveal`, and `.show` triggers a 16px rise over `--sdp-dur-reveal`.

**Reduced motion.** `tokens.css` handles this site-wide:

- Transitions and animations become effectively instant.
- The marquee, hero float and architecture nodes stop.
- Reveal content shows immediately, and `main.js` skips reveal setup.

If you add a new continuous animation, also add its selector to the reduced-motion block in `tokens.css`.

---

## 4. Icons

**Product/UI icons** are inline SVGs in an outline style (Feather/Lucide family):

```html
<svg class="sdp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
</svg>
```

- `.sdp-icon` sets `1em` sizing, `currentColor` stroke, no fill, and stroke width `var(--sdp-icon-stroke)` (2). Size an icon with `font-size` or the `--sdp-icon-sm|md|lg` tokens (16/20/24px).
- Decorative icons get `aria-hidden="true"`. An icon-only button needs an `aria-label`.
- **Do not use emoji or text glyphs** (`⚡`, `↑`, `✓`) as icons.
- Keep one icon per concept:

| Concept | Icon |
|---|---|
| Data Engineering | database |
| Architecture | layers |
| AI & ML | cpu |
| Analytics | bar-chart |
| Back to top | arrow-up |
| Reading time | clock |
| Close | x |
| Expand | chevron-down |

**Technology logos** in `assets/icons/` are third-party brand marks. Show them in their original colors, unmodified, and only to mean "we work with this technology".

---

## 5. Shape and elevation

| Token | Value | Typical use |
|---|---|---|
| `--sdp-radius-xs / sm` | 6 / 8px | Inputs, small buttons, tags |
| `--sdp-radius-md` | 12px | Menus, small cards |
| `--sdp-radius-lg` | 16px | Images, modals |
| `--sdp-radius-xl` | 20px | Feature cards, sections |
| `--sdp-radius-pill` | 999px | Pills, toggles, chips |
| `--sdp-shadow-sm / md / lg` | navy-tinted | Resting card / hover / overlay |

Shadows are navy-tinted in light mode and switch to black-based shadows in dark mode.

---

## 6. Focus and accessibility

- Keyboard focus shows a 2px brand outline (`:focus-visible`, set globally). Do not remove it with `outline: none` without adding a replacement.
- Check every change in light mode, dark mode and reduced motion, at 480px width.

---

## 7. Adding to the system

1. Add the token to `tokens.css`, with a light value and, if needed, a dark value under `body.dark`.
2. Add a line to this document.
3. Use the token. If it replaces an older value, sweep the old hex out of the stylesheets.
