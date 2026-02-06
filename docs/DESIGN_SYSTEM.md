# E-Davetiye Design System

## Philosophy

**People buy feelings, not invitations.** The platform adapts visually to different emotional preferences while keeping the brand calm, trustworthy, and premium.

- **Global brand layer** is fixed (logo, spacing, radius, typography hierarchy, animation principles, grid).
- **Themes** are emotion-driven and apply **only to invitation pages**, not to the main site (dashboard, editor, home).

---

## Token Structure

### 1. Global (fixed) — `lib/design-tokens.ts` + `app/globals.css`

- **Spacing:** `SPACING` (e.g. 4px–96px scale).
- **Radius:** `RADIUS` (sm, default, lg, xl, 2xl, 3xl).
- **Motion:** `MOTION` (durationFast/Base/Slow, easeOut, easeSoft).
- **Type scale:** `TYPE` (xs–5xl).
- **CSS:** `:root` variables such as `--brand-spacing-unit`, `--brand-radius`, `--brand-motion-duration`, `--brand-ease-out`.

Use these for site UI and layout. Do not change them per theme.

### 2. Invitation theme layer — `app/themes.css` + `lib/themes.ts`

Each theme is selected by **theme name** (e.g. "Modern Zarif", "Klasik Romantik"). Users do not pick raw colors.

**Theme CSS variables** (set via `[data-theme="theme-id"]` on the invitation wrapper):

| Variable         | Purpose                    |
|------------------|----------------------------|
| `--inv-bg`       | Background (sections)      |
| `--inv-primary`  | Primary text               |
| `--inv-secondary`| Secondary text             |
| `--inv-accent`   | Accent (decor, links)      |
| `--inv-overlay`  | Hero overlay               |
| `--inv-duration` | Transition duration (s)   |
| `--inv-ease`     | Cubic-bezier (4 numbers)   |

**Theme data** (in `lib/themes.ts`):

- `id`, `name`, `description`
- `colors`: background, primary, secondary, accent, overlay
- `fontOption`: id from `TYPOGRAPHY_STYLES` in editor-config
- `animationMood`: `"soft"` | `"balanced"` | `"sharp"` (maps to duration/easing in CSS)
- Optional `texture` for future use (e.g. very subtle paper)

---

## Where themes apply

- **Invitation view only:** Public page `/[slug]` and editor preview use `data-theme={content.themeId}`. Sections use `var(--inv-primary)` etc.
- **Site UI:** Dashboard, editor chrome, home, auth — stay neutral (no theme CSS).

---

## Adding a new theme

1. **Define in `lib/themes.ts`:**
   - Add an entry to `THEMES` with `id`, `name`, `description`, `colors`, `fontOption`, `animationMood`.
   - Use `fontOption` ids from `lib/editor-config.ts` (`TYPOGRAPHY_STYLES`).

2. **Add CSS in `app/themes.css`:**
   - New block: `[data-theme="your-theme-id"] { --inv-bg: ...; --inv-primary: ...; ... }`
   - Set `--inv-duration` and `--inv-ease` to match mood (e.g. soft: longer, softer curve).

3. **No code changes** in InvitationView or editor: they iterate over `THEMES` and apply `content.themeId`.

**Rules:**

- Contrast must stay readable; text must not blend into background.
- No harsh colors or aggressive gradients. Elegance over creativity.
- Nostalgic/paper themes: very subtle texture only; no visible noise or “dirty” look.

---

## Theme list (current)

| Id                 | Name             | Mood / use case              |
|--------------------|------------------|------------------------------|
| modern-elegance    | Modern Zarif     | Clean, contemporary, premium |
| classic-romantic   | Klasik Romantik  | Traditional, emotional        |
| nostalgic-paper    | Nostaljik Kâğıt  | Vintage elegance             |
| minimal-modern     | Minimal Modern   | Young, minimal, confident    |

---

## Content field

- `InvitationContent.themeId` (string): selected theme id. Default `"modern-elegance"`.
- When `themeId` is set and valid, the invitation view uses theme colors (from CSS) and theme `fontOption`; otherwise it falls back to `colorTheme` (palette) and `fontOption` for backward compatibility.
