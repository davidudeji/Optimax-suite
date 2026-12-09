# OptimaX Website: Brand Color System & Light/Dark Mode Spec

## 1. Goal

Ship a color system built on the official OptimaX brand tokens, brightened slightly, with a light/dark mode toggle that:

- Defaults to the visitor's operating system preference.
- Remembers an explicit choice across visits.
- Never flashes the wrong theme on load.
- Meets WCAG AA contrast in both modes.
- Is fully keyboard and screen-reader accessible.
- Keeps the current look: deep navy header and hero, teal emphasis, pale pill buttons.

## 2. Brand source

### 2.1 Official tokens (from the brand palette)

| Name | Hex | L* | Notes |
|---|---|---|---|
| Deep Navy | `#011E34` | 10.4 | Header, hero, footer bands; text on light backgrounds |
| Ocean Blue | `#033F62` | 25.1 | |
| Deep Teal | `#03587A` | 34.8 | |
| Emerald | `#04758B` | 45.1 | |
| Aqua Teal | `#099697` | 56.2 | |
| Mint Green | `#22BAA5` | 68.1 | |
| Bright Mint | `#3ADABB` | 78.8 | |
| Soft Ice | `#CEE6EA` | 89.7 | Source tint for the light-mode page background |
| White | `#FFFFFF` | 100 | Not used as a raw color (see principle 4) |

### 2.2 Brighter ramp (the working brand colors)

Each chromatic stop was raised 3 to 8 lightness points (L*) and its chroma increased 10 to 15%, with the hue held on-brand. Lighter stops are nudged 1 to 4 degrees toward green (warmer), which is the temperature shift the color theory rules call for. Soft Ice and White are unchanged.

| Name | Official | Brighter | L* official to brighter |
|---|---|---|---|
| Deep Navy | `#011E34` | `#02243D` | 10.4 to 13.3 |
| Ocean Blue | `#033F62` | `#024B74` | 25.1 to 30.2 |
| Deep Teal | `#03587A` | `#026A91` | 34.8 to 41.8 |
| Emerald | `#04758B` | `#018BA3` | 45.1 to 53.1 |
| Aqua Teal | `#099697` | `#06ADAB` | 56.2 to 64.0 |
| Mint Green | `#22BAA5` | `#26CFB3` | 68.1 to 75.0 |
| Bright Mint | `#3ADABB` | `#44EDC4` | 78.8 to 84.9 |

**Where each is used:**

- **Deep Navy (official `#011E34`)** is `--navy` and the light-mode text color. It stays at the official value because the bands are the structural dark and its contrast margins are large.
- **Deep Navy (brighter `#02243D`)** is the dark-mode page background.
- **Bright Mint (brighter `#44EDC4`)** is the accent on dark and navy surfaces.
- **Mint, Aqua, Emerald, Deep Teal and Ocean Blue (brighter)** are for illustrations, charts and the brand gradient. They are not used for body text or small UI. If one is ever needed for text, re-verify contrast first.
- **Light-mode accent `#057A90`** is the Emerald hue darkened just enough to reach 4.5:1 on light backgrounds. It is the brightest teal that still passes, which is why it is not the Emerald ramp stop itself.

## 3. Design principles

1. **Value first.** Hierarchy comes from lightness, and the UI must stay legible in grayscale. The pale CTA pill is the highest-value element on dark surfaces, and the bright mint accent sits below it.
2. **Two brand hues.** Blue-navy for structure and neutrals, teal-to-mint for accent. The official palette is one continuous sweep between them, so the two always look related. Status colors (error, success, warning) are functional and not part of the brand palette.
3. **60-30-10.** Roughly 60% neutral page and surface, 30% navy bands (header, hero, footer), 10% teal-mint accent and CTAs.
4. **No pure black or white.** Neutrals are tinted toward the brand hue, and the light surface `#FDFCF9` is slightly warm against the cooler page background, which supplies the only warm cue. Pure white appears only in print styles.
5. **Darker teal shifts cooler, lighter mint shifts warmer.** This is built into the brighter ramp and the light-mode accent.
6. **Dark mode is a re-mapping, not an inversion.** Roles stay the same and values are rebuilt for the dark context.
7. **Navy bands are identical in both modes.** The header, hero and footer stay navy in light and dark mode, so the logo never needs a light-mode variant and the site's identity stays consistent.

## 4. Design tokens

Tokens are semantic: components use role names and never raw hex values.

### 4.1 Theme-dependent tokens

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--bg` | `#F2F9FA` | `#02243D` | Page background |
| `--surface` | `#FDFCF9` | `#0D2C45` | Cards and panels |
| `--raised` | `#FDFCF9` | `#143753` | Modals and popovers; in dark mode, elevation comes from a lighter surface, not shadow |
| `--text` | `#011E34` | `#EAF2F4` | Headings and body |
| `--muted` | `#4B6170` | `#A0B7BE` | Secondary text and captions |
| `--divider` | `#D7E1E5` | `#293F55` | Decorative lines only (never form fields) |
| `--input-border` | `#778C98` | `#7995A1` | Form field borders and checkboxes |
| `--accent` | `#057A90` | `#44EDC4` | Links, icons, focus rings, emphasis text |
| `--cta-bg` | `#011E34` | `#F2F7F8` | Primary button fill |
| `--cta-fg` | `#F2F7F8` | `#011E34` | Primary button label |

### 4.2 Constant tokens (same in both modes)

| Token | Value | Purpose |
|---|---|---|
| `--navy` | `#011E34` | Header, hero, footer bands |
| `--on-navy` | `#EAF2F4` | Text on navy |
| `--on-navy-muted` | `#B5CAD0` | Secondary text on navy |
| `--on-navy-accent` | `#44EDC4` | Accent, links and focus on navy |
| `--band-cta-bg` | `#F2F7F8` | Primary button fill on navy |
| `--band-cta-fg` | `#011E34` | Primary button label on navy |
| `--brand-gradient` | `linear-gradient(90deg, #44EDC4, #06ADAB 50%, #018BA3)` | Decorative only (thin rules, top borders, illustrations); **never behind text** |

### 4.3 Verified contrast ratios

| Pair | Ratio |
|---|---|
| Light: text on bg | 15.9:1 |
| Light: text on surface | 16.6:1 |
| Light: muted on bg | 6.1:1 |
| Light: muted on surface | 6.3:1 |
| Light: accent on bg | 4.7:1 |
| Light: accent on surface | 4.9:1 |
| Light: input border on bg | 3.3:1 |
| Light: CTA label on CTA fill | 15.7:1 |
| Dark: text on bg | 14.0:1 |
| Dark: text on surface | 12.7:1 |
| Dark: text on raised | 10.9:1 |
| Dark: muted on bg | 7.6:1 |
| Dark: muted on surface | 6.8:1 |
| Dark: muted on raised | 5.9:1 |
| Dark: accent on bg | 10.7:1 |
| Dark: accent on surface | 9.7:1 |
| Dark: accent on raised | 8.3:1 |
| Dark: input border on bg | 5.0:1 |
| Dark: input border on surface | 4.5:1 |
| Dark: CTA label on CTA fill | 15.7:1 |
| Navy band: on-navy | 15.0:1 |
| Navy band: on-navy-muted | 10.0:1 |
| Navy band: on-navy-accent | 11.5:1 |
| Navy band: pale CTA fill against band | 15.7:1 |

### 4.4 Known constraints (must be respected)

- **Never use bright mint `#44EDC4` as text on a light background.** It is only 1.4:1 there. Use `--accent`, which resolves to the darker teal in light mode.
- **Do not put `--accent` text on Soft Ice or similar tinted fills.** The light-mode accent measures only 3.9:1 on `#CEE6EA`. Use `--text` on those fills.
- **Do not use theme tokens on navy bands without the band override** (Section 6.2). Page `--muted` and `--accent` are tuned for the page background, not for navy.
- **Never use `--divider` as an input border.** It measures about 1.3:1 in light mode and 1.5:1 in dark mode and is decorative only.
- **Always underline body links.** In light mode `--accent` and `--muted` have similar lightness, so links must not depend on hue alone.
- **`--brand-gradient` is decorative.** Its darker end has too little contrast against navy to carry text or icons.
- **One primary CTA per view.**

## 5. Behavior model

The visitor has a **preference** and the page has a **resolved theme**.

| Preference | Stored value | Resolved theme |
|---|---|---|
| System (default) | none (key absent) | Follows `prefers-color-scheme`, live |
| Light | `"light"` | `light` |
| Dark | `"dark"` | `dark` |

- Storage key: `theme` in `localStorage`. All reads and writes are wrapped in `try/catch` (private windows and blocked storage can throw). If storage fails, the toggle still works for the session.
- Choosing "System" removes the key rather than storing `"system"`.
- The resolved theme is applied as `data-theme="light|dark"` on `<html>`. The preference is exposed as `data-theme-preference="system|light|dark"` for the toggle UI.
- While the preference is System, a change in the OS setting updates the site immediately, with no reload.
- A change made in one tab is mirrored in other open tabs (via the `storage` event).
- **Decision to confirm:** the site is dark today, so visitors whose OS is set to light will now see light mode first. To keep dark as the default for new visitors, change the fallback in Sections 6.1 and 6.4 from the OS value to `'dark'`. The rest of the spec is unaffected.

## 6. Implementation

### 6.1 HTML head: prevent the flash of the wrong theme

Place this **inline, synchronous script as early as possible in `<head>`**, before any stylesheet. It must not be `defer`, `async`, or a module.

The browser chrome color is **constant** because the header is navy in both modes, so `theme-color` never needs to change.

```html
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#011E34">
<script>
  (function () {
    var pref = 'system';
    try {
      var s = localStorage.getItem('theme');
      if (s === 'light' || s === 'dark') pref = s;
    } catch (e) {}
    var dark = pref === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : pref === 'dark';
    var root = document.documentElement;
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-theme-preference', pref);
  })();
</script>
```

### 6.2 CSS

```css
/* Constants: identical in both modes */
:root {
  --navy: #011E34;
  --on-navy: #EAF2F4;
  --on-navy-muted: #B5CAD0;
  --on-navy-accent: #44EDC4;
  --band-cta-bg: #F2F7F8;
  --band-cta-fg: #011E34;
  --brand-gradient: linear-gradient(90deg, #44EDC4, #06ADAB 50%, #018BA3);
}

/* Light */
:root,
:root[data-theme="light"] {
  color-scheme: light;
  --bg: #F2F9FA;
  --surface: #FDFCF9;
  --raised: #FDFCF9;
  --text: #011E34;
  --muted: #4B6170;
  --divider: #D7E1E5;
  --input-border: #778C98;
  --accent: #057A90;
  --cta-bg: #011E34;
  --cta-fg: #F2F7F8;
  --shadow: 0 1px 2px rgb(1 30 52 / 0.08), 0 4px 12px rgb(1 30 52 / 0.08);
}

/* Dark */
:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #02243D;
  --surface: #0D2C45;
  --raised: #143753;
  --text: #EAF2F4;
  --muted: #A0B7BE;
  --divider: #293F55;
  --input-border: #7995A1;
  --accent: #44EDC4;
  --cta-bg: #F2F7F8;
  --cta-fg: #011E34;
  --shadow: none; /* elevation = lighter surface, not shadow */
}

/* No-JS fallback: follow the OS when the script did not run.
   Keep these values in sync with the dark block above. */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    color-scheme: dark;
    --bg: #02243D;
    --surface: #0D2C45;
    --raised: #143753;
    --text: #EAF2F4;
    --muted: #A0B7BE;
    --divider: #293F55;
    --input-border: #7995A1;
    --accent: #44EDC4;
    --cta-bg: #F2F7F8;
    --cta-fg: #011E34;
    --shadow: none;
  }
}

/* Base */
body { background: var(--bg); color: var(--text); }
a { color: var(--accent); text-decoration: underline; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

.card { background: var(--surface); box-shadow: var(--shadow); }
.btn-primary { background: var(--cta-bg); color: var(--cta-fg); }
input, select, textarea { border: 1px solid var(--input-border); }
hr, .divider { border-color: var(--divider); }

/* Navy bands (header, hero, footer): remap tokens so children just work.
   Identical in light and dark mode. */
.band-navy {
  background: var(--navy);
  color: var(--on-navy);
  --text: var(--on-navy);
  --muted: var(--on-navy-muted);
  --accent: var(--on-navy-accent);
  --cta-bg: var(--band-cta-bg);
  --cta-fg: var(--band-cta-fg);
  --divider: #293F55;
  --input-border: #7995A1;
}

/* Prevent mixed-color flicker while the theme switches */
.theme-switching, .theme-switching * { transition: none !important; }

@media print {
  :root { /* always print in light values */
    --bg: #fff; --surface: #fff; --text: #000; --muted: #333;
  }
}
```

Notes:

- `color-scheme` makes native controls, scrollbars and form widgets match the theme automatically.
- Do not add `transition` on color properties site-wide. If a theme fade is wanted, wrap it in `@media (prefers-reduced-motion: no-preference)`.
- Because `.band-navy` redefines the tokens, any component dropped into the header, hero or footer picks up the correct colors with no extra CSS.

### 6.3 Hero section

The hero uses a photo behind white text with a teal-mint emphasis line. Contrast over a photo depends on the overlay, so the overlay opacity is part of the spec.

```css
.hero { position: relative; }
.hero::before {
  content: "";
  position: absolute; inset: 0;
  background: linear-gradient(
    180deg,
    rgb(1 30 52 / 0.85),
    rgb(1 30 52 / 0.80) 60%,
    rgb(1 30 52 / 0.90)
  );
}
.hero > * { position: relative; }
.hero h1 .emphasis { color: var(--accent); } /* resolves to #44EDC4 on the navy band */
```

Worst-case contrast (photo pixel pure white under the overlay):

| Overlay opacity | Body text `#EAF2F4` | Muted `#B5CAD0` | Accent `#44EDC4` |
|---|---|---|---|
| 0.70 | 5.6:1 | 3.7:1 | 4.3:1 |
| 0.75 | 6.7:1 | 4.5:1 | 5.2:1 |
| 0.80 | 8.0:1 | 5.3:1 | 6.1:1 |
| 0.85 | 9.5:1 | 6.4:1 | 7.3:1 |

**Rule:** the overlay must be at least 0.80 anywhere text sits. At 0.70 the muted subtext fails AA for body text.

### 6.4 Theme module

```js
const KEY = 'theme';
const root = document.documentElement;
const mq = window.matchMedia('(prefers-color-scheme: dark)');

export function getPreference() {
  try {
    const s = localStorage.getItem(KEY);
    return s === 'light' || s === 'dark' ? s : 'system';
  } catch { return 'system'; }
}

function resolve(pref) {
  return pref === 'system' ? (mq.matches ? 'dark' : 'light') : pref;
}

function apply(pref) {
  root.classList.add('theme-switching');
  root.setAttribute('data-theme', resolve(pref));
  root.setAttribute('data-theme-preference', pref);
  // remove after the browser has painted the new values
  requestAnimationFrame(() =>
    requestAnimationFrame(() => root.classList.remove('theme-switching')));
}

export function setPreference(pref) {
  try {
    if (pref === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch {}
  apply(pref);
}

// Live-follow the OS only while the preference is "system"
mq.addEventListener('change', () => {
  if (getPreference() === 'system') apply('system');
});

// Sync across tabs
window.addEventListener('storage', (e) => {
  if (e.key === KEY || e.key === null) apply(getPreference());
});
```

### 6.5 Toggle UI

Use a three-option segmented control: **Light, System, Dark**.

```html
<div role="radiogroup" aria-label="Color theme" class="theme-toggle">
  <button role="radio" aria-checked="false" data-pref="light"  aria-label="Light theme">☀</button>
  <button role="radio" aria-checked="true"  data-pref="system" aria-label="Match system theme">⌬</button>
  <button role="radio" aria-checked="false" data-pref="dark"   aria-label="Dark theme">☾</button>
</div>
```

```css
/* The header is a navy band, so these resolve to on-navy values in both modes */
.theme-toggle button { color: var(--muted); min-width: 44px; min-height: 44px; }
.theme-toggle button[aria-checked="true"] {
  color: var(--accent);
  background: rgb(255 255 255 / 0.12);
  outline: 1px solid var(--accent); /* selected state is not color-only */
}
```

- On load, set `aria-checked="true"` on the button matching `getPreference()`. The server-rendered HTML does not know the preference, so this must be set client-side. In SSR frameworks, render the control only after mount to avoid hydration mismatch.
- Click calls `setPreference(btn.dataset.pref)` and updates `aria-checked`.
- Keyboard: roving tabindex with arrow keys moving between options and Space/Enter selecting.
- Minimum 44x44 px hit area per option.
- **Placement:** on desktop, in the header (a navy band). On mobile, the header only has room for the logo and the menu button, so put the control at the top of the opened menu panel. If it must stay visible in the mobile header, use a single icon button with `aria-pressed` that switches light/dark, with "Reset to system" in the menu.

### 6.6 Framework notes

- **Next.js:** `next-themes` with `attribute="data-theme"`, `defaultTheme="system"`, `enableSystem`, and `suppressHydrationWarning` on `<html>`. Gate the toggle behind a `mounted` flag. It replaces 6.1 and 6.4 but must still produce the same attributes and tokens.
- **Angular:** a root-provided `ThemeService` holding the preference in a signal, wrapping the 6.4 logic. The 6.1 script goes inline in `index.html`.
- **Plain HTML or React SPA:** use 6.1 and 6.4 as written.

## 7. Assets and content

- **Logo:** the existing logo is used **as is, inside the navy header and footer in both modes**. No light-mode variant is needed. Any placement of the logo on a light surface (emails, documents, a light-mode card) requires a separate variant, which is out of scope here.
- **Images with transparency or baked-in backgrounds:** audit each one in both modes. Prefer SVG with `currentColor` or token fills.
- **Photos:** keep as is. Hero photos sit under the Section 6.3 overlay; other photos may be dimmed slightly in dark mode with `filter: brightness(0.92)`.
- **Charts and illustrations:** use the brighter ramp stops from Section 2.2, and show series differences with lightness and pattern as well as hue. Do not introduce a third brand hue.
- **Third-party embeds** (forms, maps, chat widgets): verify they follow `color-scheme` or provide a themed variant; otherwise place them on a `--surface` card.

## 8. Acceptance criteria

**Brand match**
- [ ] Every brand color in the build traces to Section 2.1 (official) or Section 2.2 (brighter), with no stray hex values.
- [ ] The teal-mint emphasis on the hero headline uses `--accent` (`#44EDC4` on navy) and visibly matches the logo's teal family while reading brighter than before.
- [ ] Header, hero and footer are the same navy in light and dark mode, and the logo displays correctly in both.
- [ ] Primary buttons are pale pills on navy bands, and navy pills on light page backgrounds.
- [ ] No amber, orange or other warm brand color appears outside warning states.

**Load behavior**
- [ ] A hard reload with a stored dark preference shows no light flash, and vice versa.
- [ ] With no stored preference, the first paint matches the OS setting (or dark, if the Section 5 decision is made).
- [ ] With JavaScript disabled, the site follows the OS preference via the CSS fallback.

**Behavior**
- [ ] Switching to System and then changing the OS theme updates the site live.
- [ ] Choosing Light or Dark persists across reloads and sessions.
- [ ] A change in one tab appears in other open tabs.
- [ ] The toggle still works (for the session) with `localStorage` blocked.
- [ ] No console errors or hydration warnings.

**Accessibility**
- [ ] The toggle is fully operable by keyboard with a visible focus ring in both modes and on navy bands.
- [ ] The screen reader announces the group name, each option's label and which one is checked.
- [ ] All text and UI meet the ratios in Section 4.3 (re-verify any new token pairing).
- [ ] Links are underlined, and no information depends on color alone.
- [ ] Hero overlay is at least 0.80 behind all text, tested over the brightest part of every hero image.
- [ ] `prefers-reduced-motion` users get no theme transition.
- [ ] Windows High Contrast / `forced-colors` mode remains usable (do not override system colors).

**Visual**
- [ ] Grayscale screenshots of key pages (home, pricing, sign-up) keep a clear hierarchy in both modes, with the primary CTA as the strongest element.
- [ ] Exactly one primary CTA per view.
- [ ] No pure `#000` or `#fff` anywhere except print styles.
- [ ] `--brand-gradient` appears only on decorative elements, never behind text.
- [ ] Printing always produces a light layout.

## 9. Out of scope

- Per-user theme stored on the server or synced to an account.
- Additional brand themes or high-contrast custom themes.
- A light-background version of the logo.
- Redesigning the ERP application UI (this spec covers the marketing website; reuse the same tokens there later).