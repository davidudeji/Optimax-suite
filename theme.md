# OptimaX Website Theme System

## Status and scope

This specification must be reviewed before implementation. This phase updates
the design specification only; it does not change application code.

The scope is the public Angular marketing website, including the header,
footer, home page, product pages, pricing, sign-up, contact, and other public
routes. It defines a shared light/dark theme without redesigning page layouts
or ERP application workflows.

Out of scope:

- A server-side or account-synced theme preference
- A redesign of existing product functionality
- A light-background logo variant
- New brand themes or custom high-contrast themes
- Third-party widget feature changes beyond theme compatibility

## 1. Goals

Ship a logo-derived theme system that:

- follows the visitor's operating-system preference by default;
- remembers an explicit Light or Dark choice across visits;
- applies the resolved theme before the first paint;
- preserves the existing deep-navy identity in both modes;
- meets WCAG AA contrast for text and essential UI;
- works with keyboard, screen-reader, print, and reduced-motion users;
- migrates the existing Angular styles without one-off page-specific colors;
- provides a clear implementation and verification plan for the team.

## 2. Brand and visual direction

### 2.1 Existing brand inputs

The existing public site and logo establish these brand roles:

| Source | Approximate value | Role |
|---|---:|---|
| Logo teal | `#03C3B7` | Accent on navy and dark surfaces |
| Logo cyan-blue | `#0391A7` | Decorative gradient midpoint |
| Logo deep blue | `#034D79` | Decorative gradient end |
| Existing deep navy | `#08091F` | Header, hero, footer, strong surfaces |
| Existing light surface | `#F3F6FB` | Light page and pale CTA fill |

Official brand source files are the source of truth. If the official hex values
differ from these values, update this specification and the implementation
before final visual QA.

The palette uses cool blue-navy and teal values with neutral text and surfaces.
Warm colors are reserved for semantic warnings or errors and are not brand
colors.

### 2.2 Design principles

1. **Hierarchy by value.** The lightest primary CTA and darkest text provide the
   strongest contrast. The interface must remain recognizable in grayscale.
2. **Two brand hues.** Blue-navy and teal carry the identity; neutrals carry
   surfaces and text.
3. **Dark mode is remapping, not inversion.** Roles remain fixed while values
   are rebuilt for the dark context.
4. **Navy bands stay constant.** The header, hero, and footer remain navy in
   both modes. Do not introduce a light-mode logo variant or alternate navy.
5. **Semantic over literal.** Components consume role tokens instead of raw hex
   values.
6. **No pure black or white defaults.** Darks are blue-navy; light surfaces are
   neutral or slightly cool.
7. **One primary CTA per view.** Secondary actions use less visually dominant
   styles.

## 3. Theme behavior

The visitor has a preference and the document has a resolved theme.

| Preference | Stored value | Resolved theme |
|---|---|---|
| System | key absent | follows `prefers-color-scheme` and updates live |
| Light | `"light"` | light |
| Dark | `"dark"` | dark |

Rules:

- The storage key is `theme`.
- New visitors with no explicit choice follow the operating-system preference.
- Choosing System removes the key rather than storing `"system"`.
- All storage reads and writes are guarded because private browsing or browser
  policy may block `localStorage`.
- Storage failure must not prevent the toggle from working for the session.
- The resolved theme is written to `<html data-theme="light|dark">`.
- The preference is written to
  `<html data-theme-preference="system|light|dark">`.
- While the preference is System, OS theme changes apply immediately.
- Changes made in another tab are synchronized with the `storage` event.
- A theme change must not introduce a scroll shift or page layout change.

## 4. Semantic tokens

Components must consume these semantic tokens, using existing brand tokens only
as compatibility aliases during migration.

### 4.1 Theme-dependent tokens

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--bg` | `#F3F6FB` | `#0C1130` | Page background |
| `--surface` | `#FBFCFA` | `#141A3F` | Cards and panels |
| `--raised` | `#FBFCFA` | `#1D2450` | Modals, menus, popovers |
| `--text` | `#0A1030` | `#EEF2F9` | Headings and body text |
| `--muted` | `#44506A` | `#9AA6BE` | Secondary text and captions |
| `--divider` | `#D5DCE8` | `#232B52` | Decorative lines only |
| `--input-border` | `#7A869C` | `#8591AB` | Form borders and controls |
| `--accent` | `#0B6E80` | `#03C3B7` | Links, icons, focus, emphasis |
| `--cta-bg` | `#0B1030` | `#F3F6FB` | Primary button fill outside bands |
| `--cta-fg` | `#F3F6FB` | `#08091F` | Primary button label |
| `--shadow` | existing soft shadow | `none` | Elevation |

### 4.2 Constant band tokens

| Token | Value | Purpose |
|---|---|---|
| `--navy` | `#08091F` | Header, hero, footer |
| `--on-navy` | `#EEF2F9` | Main text on navy |
| `--on-navy-muted` | `#B4BED2` | Secondary text on navy |
| `--on-navy-accent` | `#03C3B7` | Accent and focus on navy |
| `--band-cta-bg` | `#F3F6FB` | Primary CTA fill on navy |
| `--band-cta-fg` | `#08091F` | Primary CTA label on navy |
| `--brand-gradient` | `linear-gradient(90deg, #03C3B7, #0391A7 50%, #034D79)` | Decorative only |

### 4.3 Compatibility aliases

During migration, existing Angular variables remain valid aliases:

| Existing variable | Semantic target |
|---|---|
| `--brand-surface` | `--bg` |
| `--brand-text` | `--text` |
| `--brand-muted` | `--muted` |
| `--brand-border` | `--divider` |
| `--brand-accent` / `--brand-teal` | `--accent` |
| `--brand-action` | `--cta-bg` |

The alias mapping must be replaced with direct token usage page by page. A
completed page must not declare a private set of conflicting theme variables.

### 4.4 Contrast requirements

The following existing palette pairs are approved baseline values:

| Pair | Minimum ratio |
|---|---:|
| Light text on bg | 17.2:1 |
| Light muted on bg | 7.5:1 |
| Light accent on bg | 5.5:1 |
| Light input border on bg | 3.4:1 |
| Dark text on bg | 16.4:1 |
| Dark muted on bg | 7.5:1 |
| Dark accent on bg | 8.3:1 |
| Dark input border on bg | 5.8:1 |
| Navy text on navy | 17.5:1 |
| Navy secondary text on navy | 10.5:1 |
| Navy accent on navy | 8.9:1 |

Recalculate every pairing if a palette value changes. Non-text UI boundaries
need at least 3:1 against their adjacent state. Text at 18px regular or 14px
bold should also be checked against the 3:1 large-text exception.

### 4.5 Known constraints

- Never render `#03C3B7` as text on a light surface. Use `--accent`.
- Never use `--divider` or `--brand-border` for an input boundary.
- Always underline links in body copy. Do not rely on teal versus navy alone.
- Use the `--accent` override on `.band-navy`; do not use page tokens directly.
- Never place text or icons on `--brand-gradient`.
- Do not use warm brand colors outside semantic warning, error, or
  notification states.

## 5. Initial-load and Angular behavior

### 5.1 Flash prevention

Add a synchronous inline script to `src/index.html` before styles and
application content load. It must read the preference, resolve the theme, and
set both data attributes on `<html>`.

The script must:

- use no module or async/defer syntax;
- catch blocked or unavailable `localStorage`;
- default to the OS preference when no valid stored preference exists;
- ignore unknown stored values;
- work before Angular bootstraps.

### 5.2 CSS fallback

Keep a CSS fallback for JavaScript-disabled browsing:

- `:root` defines light values by default;
- `@media (prefers-color-scheme: dark)` defines dark values only when
  `[data-theme]` is absent;
- `color-scheme` is set on the root and in both theme attribute selectors;
- native form controls, scrollbars, and selection controls follow the active
  theme.

The inline script is not a permanent library dependency. Angular owns runtime
changes after load.

### 5.3 Angular theme service

Implement a root-provided `ThemeService` for Angular. It should own:

- preference and resolved-theme signals or observables;
- `matchMedia('(prefers-color-scheme: dark)')`;
- guarded `localStorage` reads and writes;
- live OS preference handling only when preference is System;
- cross-tab synchronization;
- document attribute updates;
- listener cleanup on service destruction.

The service API should be:

```ts
type ThemePreference = 'system' | 'light' | 'dark';
type ResolvedTheme = 'light' | 'dark';

interface ThemeService {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference(preference: ThemePreference): void;
}
```

The implementation may use Angular signals or observables but must retain these
observable behaviors. Do not dispatch an application-wide custom event for theme
changes unless a third-party integration explicitly requires it.

### 5.4 Theme switching

Add `.theme-switching` and `.theme-switching *` with
`transition: none !important` only during one animation frame. Remove it after
the browser has painted the new values.

Do not add a global color or background transition to every element. Theme
transitions may be introduced later in a reduced-motion media query, but the
default behavior should be immediate.

## 6. Toggle UI

### 6.1 Desktop

Use a three-option segmented control in the desktop header:

```text
[ sun ][ monitor ][ moon ]
Light  System  Dark
```

The visual control may be icon-only when labels are present through accessible
names, but a visible text label or tooltip must remain discoverable. System is
the default for no stored preference.

### 6.2 Mobile

On mobile widths, place the toggle at the top of the opened menu panel.

If a compact header control is retained, it may be one icon-only button that
cycles Light, System, and Dark. The menu must provide a direct way to choose
all three options and must not hide the System option behind a cycle-only UI.

### 6.3 Accessible markup

Prefer native `<button>` elements inside a radiogroup:

- the container exposes `role="radiogroup"` and an accessible name;
- each option exposes `role="radio"` and `aria-checked`;
- each option has a unique accessible name;
- roving tabindex allows arrow-key movement;
- Space and Enter select the focused option;
- each hit area is at least 44x44 CSS pixels;
- focus is visible in both themes and on navy bands;
- an active state is indicated with shape/outline as well as color.

Server-rendered markup may render unselected controls and must avoid hydration
mismatch. Angular may initialize checked states after the service is ready.

### 6.4 Placement

The header is a navy band. Toggle styles must use `--on-navy-muted`,
`--on-navy-accent`, and a navy-compatible selected background. The control
must not inherit page `--accent`, `--muted`, or `--cta-*` values.

## 7. CSS architecture

Add theme tokens to `src/styles.css` and use the existing Angular component CSS
as the migration surface.

### 7.1 Required CSS structure

```css
:root {
  /* constant brand and band tokens */
  color-scheme: light;
  --navy: #08091F;
  --on-navy: #EEF2F9;
  --on-navy-muted: #B4BED2;
  --on-navy-accent: #03C3B7;

  /* light defaults */
  --bg: #F3F6FB;
  --surface: #FBFCFA;
  --raised: #FBFCFA;
  --text: #0A1030;
  --muted: #44506A;
  --divider: #D5DCE8;
  --input-border: #7A869C;
  --accent: #0B6E80;
  --cta-bg: #0B1030;
  --cta-fg: #F3F6FB;
  --shadow: 0 1px 2px rgb(8 9 31 / 0.08),
    0 4px 12px rgb(8 9 31 / 0.08);

  /* compatibility aliases */
  --brand-surface: var(--bg);
  --brand-text: var(--text);
  --brand-muted: var(--muted);
  --brand-border: var(--divider);
  --brand-accent: var(--accent);
  --brand-teal: var(--accent);
  --brand-action: var(--cta-bg);
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0C1130;
  --surface: #141A3F;
  --raised: #1D2450;
  --text: #EEF2F9;
  --muted: #9AA6BE;
  --divider: #232B52;
  --input-border: #8591AB;
  --accent: #03C3B7;
  --cta-bg: #F3F6FB;
  --cta-fg: #08091F;
  --shadow: none;

  --brand-surface: var(--bg);
  --brand-text: var(--text);
  --brand-muted: var(--muted);
  --brand-border: var(--divider);
  --brand-accent: var(--accent);
  --brand-teal: var(--accent);
  --brand-action: var(--cta-bg);
}

.band-navy {
  background: var(--navy);
  color: var(--on-navy);
  --text: var(--on-navy);
  --muted: var(--on-navy-muted);
  --accent: var(--on-navy-accent);
  --cta-bg: var(--band-cta-bg);
  --cta-fg: var(--band-cta-fg);
  --divider: #232B52;
  --input-border: #8591AB;
}

.theme-switching,
.theme-switching * {
  transition: none !important;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
```

### 7.2 Navy bands

The header, hero, and footer must include `.band-navy` or an equivalent
component-owned band override. The override must cover text, links, muted text,
CTAs, borders, and focus.

The logo remains at full brand contrast against navy. Do not invert or recolor
the logo image in CSS.

### 7.3 Existing hard-coded and section-specific styles

Before implementation, inventory component styles that:

- use literal white, black, navy, teal, or gray values;
- define page-local `--public-*` or `--home-*` variables;
- contain dark-only overrides;
- use Tailwind color utilities for text or surface;
- recolor transparent SVGs or embedded logos.

Replace shared page surfaces and text with semantic tokens. Preserve
intentional section constants, such as the navy hero, and document those values
instead of inheriting accidental page variables.

## 8. Components and content

### 8.1 Cards and panels

- cards use `--surface`;
- elevated menus and dialogs use `--raised`;
- card borders use `--divider` only where decorative;
- interactive card focus uses `--accent`;
- card text uses `--text` and `--muted`.

### 8.2 Forms

- field background follows native `--surface`;
- field border is `--input-border`;
- labels use `--text`;
- helper text uses `--muted`;
- invalid, success, and warning states use semantic status tokens if added;
- do not use `--divider` for a field boundary;
- validation information must include text or icon, not only red/green.

### 8.3 Hero and photos

The home hero is not a simple text-on-background case. It may use a navy
overlay over an existing photo.

At all text positions, the final composited background must provide at least:

- 4.5:1 for normal text;
- 3:1 for large text;
- 3:1 for essential icons and controls.

Use a minimum navy overlay opacity of 0.80. 0.80 over a pure-white pixel keeps
body text above 9:1 and navy-muted text above 6:1 in the approved example.

The overlay must be present even if the photo appears dark. Recheck every hero
variant, breakpoint, and the brightest point of each photo.

### 8.3 Images and third-party content

- Audit transparent and baked-in-background assets in both themes.
- Prefer SVG assets using `currentColor` or semantic token fills.
- Do not globally brighten or darken every photograph.
- If a photo needs a dark-mode adjustment, use a component-local filter such
  as `brightness(0.92)` and recheck text beneath it.
- Partner and customer logos must retain their approved legibility.
- Third-party embeds must honor `color-scheme` or be placed on a neutral
  `--surface` card.
- Native browser widgets must not be reset to hard-coded light colors.

## 9. Print and accessibility modes

### 9.1 Print

Printing must always use a light, readable layout:

- set print page and surface backgrounds to white;
- set main text to near-black;
- set secondary text to a dark neutral;
- suppress theme shadows;
- ensure links include their destination only if the existing print system
  requires it.

No theme toggle or interactive-only control should appear in print unless it is
part of functional print output.

### 9.2 Reduced motion

No theme transition is required. If a transition is added later, scope it to
`@media (prefers-reduced-motion: no-preference)`.

### 9.3 Forced colors

Do not override system colors in Windows High Contrast or `forced-colors` mode.
Preserve native borders and `ButtonText`, `Canvas`, and `Highlight` mappings.
Do not remove visible focus outlines.

## 10. Implementation plan

Implement in separate, reviewable phases:

1. **Baseline and inventory**
   - Confirm official logo and palette assets.
   - Inventory theme-sensitive styles and third-party surfaces.
   - Define the existing route and component test surface.
2. **Token foundation**
   - Add constant, light, dark, and compatibility tokens to `src/styles.css`.
   - Add navy-band overrides and the print/reduced-motion/forced-colors rules.
   - Add the flash-prevention script and metadata to `src/index.html`.
3. **Angular service**
   - Add `ThemeService`.
   - Initialize it through the root component or app bootstrap.
   - Add storage, media-query, cross-tab, and cleanup behavior.
4. **Toggle UI**
   - Add the desktop segmented control to the navigation.
   - Add the mobile menu control.
   - Ensure roving keyboard behavior and accessible names.
5. **Page migration**
   - Replace shared and high-impact hard-coded colors first:
     header/footer, home, pricing, sign-up, contact, and product pages.
   - Migrate components page by page and remove conflicting local theme variables.
   - Avoid unrelated layout redesigns.
6. **Asset and embed audit**
   - Review images, logos, charts, maps, forms, and chat widgets.
   - Apply component-local fixes only where tokens do not work.
7. **Verification**
   - Run Angular unit tests and the smallest relevant build.
   - Verify desktop and mobile in both themes.
   - Run contrast, keyboard, storage, cross-tab, reload, and print checks.

## 11. Acceptance criteria

### Brand

- [ ] Teal emphasis uses `#03C3B7` on navy and `--accent` on page surfaces.
- [ ] Header, hero, and footer remain the same navy in both themes.
- [ ] Primary CTAs use the approved pale/navy pairings.
- [ ] Warm colors appear only in semantic states.
- [ ] Official brand assets have been compared with the sampled values.

### Load behavior

- [ ] Stored Light or Dark preferences show no wrong-theme flash on reload.
- [ ] No stored preference resolves from the OS setting.
- [ ] JavaScript-disabled CSS follows the OS preference.
- [ ] No console errors or Angular hydration warnings occur.

### Runtime behavior

- [ ] The toggle changes the document theme immediately.
- [ ] System preference updates live after an OS theme change.
- [ ] Light and Dark choices persist across reloads.
- [ ] Choosing System removes the stored key.
- [ ] Cross-tab changes synchronize.
- [ ] The toggle works for the current session when storage is blocked.
- [ ] Media-query and storage listeners are cleaned up.

### Accessibility

- [ ] Toggle options have radiogroup semantics and accessible names.
- [ ] Arrow, Enter, and Space keyboard interaction work.
- [ ] Focus is visible on page and navy backgrounds.
- [ ] Hit areas are at least 44x44 px.
- [ ] Text and UI meet the ratios in Section 4.4.
- [ ] Links in body copy are underlined.
- [ ] Information is never conveyed by color alone.
- [ ] Hero text meets contrast over the brightest photo area.
- [ ] Reduced-motion and forced-colors behavior are usable.

### Visual verification

- [ ] Home, pricing, sign-up, contact, and representative product pages pass
  desktop and mobile review in both themes.
- [ ] Grayscale screenshots retain clear hierarchy.
- [ ] Cards, controls, and native inputs remain visually distinct.
- [ ] No hard-coded white or near-white text remains on unintended surfaces.
- [ ] Each view retains exactly one primary CTA.
- [ ] Printing produces a readable light layout.

## 12. Validation matrix

| Scenario | Desktop | Mobile | Expected result |
|---|---:|---:|---|
| No preference, OS light | required | required | light on first paint |
| No preference, OS dark | required | required | dark on first paint |
| Stored light | required | required | no wrong-theme flash |
| Stored dark | required | required | no wrong-theme flash |
| OS change in System mode | required | required | resolved theme changes live |
| Cross-tab storage change | required | optional | synchronized theme |
| Blocked localStorage | required | required | toggle works for session |
| Keyboard-only toggle | required | required | operable and visible |
| Print preview | required | optional | light, readable layout |
| Windows forced colors | required | optional | native colors and focus remain usable |
