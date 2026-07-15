# Morrow Notes Design System

## 1. Atmosphere / signature

Morrow Notes feels like a slim literary journal laid on rose paper: airy but not empty, tactile rather than glossy, and organized with editorial rules instead of dashboard cards. The recognizable gesture is the pairing of high-contrast serif headlines with cranberry hairlines and clipped photographic crops. The system stays light across every route and never introduces a dark section.

Design read: multi-route editorial reading room for curious readers, romantic paper language, contemporary magazine direction. `DESIGN_VARIANCE 6/10`, `MOTION_INTENSITY 3/10`, `VISUAL_DENSITY 6/10`.

Do: use rules, whitespace, offset columns, italic serif notes, and numbered metadata.

Do not: use purple or blue gradients, glass effects, pill-heavy interfaces, equal three-card feature rows, fake status indicators, or a centered dark hero.

## 2. Color

- `--paper: #FEFCFA` — main background.
- `--paper-raised: #FFFFFF` — raised reading surfaces and inputs.
- `--blush: #F3E7E9` — quiet section wash.
- `--rose-paper: #E7CED3` — selected and decorative surfaces.
- `--ink: #2C2526` — primary text, 14.7:1 on paper.
- `--ink-soft: #675A5D` — secondary text, 6.1:1 on paper.
- `--cranberry: #8E3F54` — primary actions, links, and focus punctuation.
- `--cranberry-deep: #6D2D40` — hover and active state.
- `--on-cranberry: #FFFFFF` — primary action text, 7.6:1 on cranberry.
- `--line: #D8C5C9` — structural hairlines.
- `--line-strong: #B999A1` — stronger separators and input hover.
- `--success: #2E6B53` — success confirmation.
- `--danger: #9E2F43` — destructive and error feedback.
- `--ring: #8E3F54` — focus ring.
- `--overlay: rgba(44, 37, 38, 0.58)` — modal scrim.
- `--shadow-ink: rgba(79, 46, 56, 0.12)` — tinted elevation.
- `--shadow-deep: rgba(79, 46, 56, 0.18)` — modal elevation.

All normal text/background pairs target WCAG AA. White text is reserved for cranberry buttons.

## 3. Typography

Font stacks:

- Display: `Cormorant Garamond`, `Iowan Old Style`, `Baskerville`, `Times New Roman`, serif. Intent: delicate literary contrast and recognizable editorial voice.
- Interface: `DM Sans`, `Aptos`, `Segoe UI`, sans-serif. Intent: compact, calm navigation and metadata.

Role ramp:

- `--type-display: clamp(3.5rem, 9vw, 8rem)` / 500 / 0.84 / -0.055em.
- `--type-hero: clamp(2.75rem, 6vw, 5.5rem)` / 500 / 0.92 / -0.045em.
- `--type-h1: clamp(2.5rem, 5vw, 4.75rem)` / 500 / 0.98 / -0.04em.
- `--type-h2: clamp(2rem, 3.8vw, 3.5rem)` / 500 / 1.02 / -0.035em.
- `--type-h3: clamp(1.5rem, 2.2vw, 2rem)` / 500 / 1.08 / -0.02em.
- `--type-lede: clamp(1.125rem, 1.7vw, 1.375rem)` / 400 / 1.7 / -0.01em.
- `--type-body: 1rem` / 400 / 1.7 / 0.
- `--type-small: 0.875rem` / 500 / 1.5 / 0.01em.
- `--type-label: 0.75rem` / 600 / 1.3 / 0.12em.
- `--type-micro: 0.6875rem` / 600 / 1.3 / 0.1em.

Display copy may use italics for one phrase per heading. Interface copy never uses italics.

## 4. Spacing

Base unit: `4px`.

- `--space-1: 0.25rem` (4px)
- `--space-2: 0.5rem` (8px)
- `--space-3: 0.75rem` (12px)
- `--space-4: 1rem` (16px)
- `--space-5: 1.25rem` (20px)
- `--space-6: 1.5rem` (24px)
- `--space-8: 2rem` (32px)
- `--space-10: 2.5rem` (40px)
- `--space-12: 3rem` (48px)
- `--space-16: 4rem` (64px)
- `--space-20: 5rem` (80px)
- `--space-24: 6rem` (96px)
- `--space-32: 8rem` (128px)

Layout tokens:

- `--page-gutter: clamp(1rem, 4vw, 4rem)`.
- `--content-max: 90rem`.
- `--reading-max: 46rem`.
- `--nav-height: 5rem`.
- `--rule: 1px`.

No off-grid pixel spacing is allowed beyond the one-pixel rule.

## 5. Components

### Navigation

Paper background, ink text, bottom line, `--space-4` to `--space-6` horizontal gap, zero radius. Links use small interface type. Hover changes to cranberry, active adds a cranberry underline, focus uses the global ring. Mobile navigation expands as a bordered paper sheet with the same theme.

### Primary button

Cranberry background, white text, `--space-3 --space-6` padding, `--radius-sm`, one-pixel cranberry border, label typography. Hover uses cranberry-deep and a small upward transform. Active removes the transform. Focus uses the ring. Disabled uses rose-paper, ink-soft, and no transform.

### Secondary link/button

Transparent background, ink text, bottom cranberry rule, zero visual fill. Hover changes text to cranberry. Focus uses the ring.

### Post index row

Paper background, top hairline, zero radius, split editorial grid with a serif sequence number, title/body, and author. Hover shifts the title to cranberry and raises the image crop with transform only. Focus-within uses ring color on the rule.

### User directory row

Blush or paper alternating surface, top hairline, zero radius. Name is serif, contact and company use small interface type. Entire row is linked with an explicit “글 보기” action.

### Form fields

White background, ink text, one-pixel line border, `--radius-sm`, `--space-3 --space-4` padding. Hover uses line-strong. Focus uses a two-pixel ring and cranberry border. Invalid uses danger. Disabled uses blush and ink-soft.

### Modal

Native dialog with white paper surface, `--radius-lg`, `--space-8` padding, deep tinted shadow, overlay scrim. Focus enters the heading, Escape and explicit close both work.

### State panel

Blush surface, cranberry top rule, `--space-8` padding, zero radius. Covers loading, error, empty, and 404. Error exposes a retry or safe-navigation action.

Shape scale:

- `--radius-sm: 0.25rem`.
- `--radius-md: 0.5rem`.
- `--radius-lg: 1rem`.
- `--radius-round: 999rem`, reserved only for avatar initials.

## 6. Motion

- `--motion-fast: 140ms`.
- `--motion-base: 220ms`.
- `--motion-slow: 360ms`.
- `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`.
- `--ease-standard: cubic-bezier(0.2, 0, 0, 1)`.

Only transform, opacity, and filter animate. Page content enters with a short opacity and vertical transform. Hover uses at most `translateY(-0.25rem)`. Under `prefers-reduced-motion: reduce`, all transforms and transitions are removed and scroll behavior is instant.

## 7. Depth

Depth is primarily borders plus tonal paper shifts. Shadows are reserved for floating navigation on mobile and dialogs.

- `--shadow-1: 0 0.25rem 1rem var(--shadow-ink)`.
- `--shadow-2: 0 1rem 3rem var(--shadow-deep)`.

Do not place the same shadow on every card. Post and user listings remain flat.
