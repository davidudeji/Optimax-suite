# OptimaX Landing Page Redesign Specification

## Status and scope

This document defines the redesign of the OptimaX Suites homepage and records
its implementation status.

The goal is to give the landing page a polished visual direction inspired by
the supplied Native Teams references while organizing the homepage into
exactly six top-level content sections. Alternate dark and light backgrounds
across those sections, beginning with a dark hero. Keep the shared navbar and
footer dark and consistent across every page.

The six-section count applies to content inside the homepage `<main>`. The
global navigation and footer are outside that count. The alternating theme
applies to the homepage content; the shared navbar and footer stay dark on all
routes. A later approved follow-up applies the homepage's shared layout and
brand patterns to all public pages; onboarding and blog administration remain
outside that scope.

## Research and current state

- The reference screenshot uses a near-black navigation and hero, bright
  headline emphasis, a strong hero visual, clear calls to action, and a compact
  trust strip. These are visual principles to adapt, not elements to copy.
- Preserve OptimaX branding, its existing teal accent, and its own product
  screenshots. Do not copy Native Teams’ logo, pink brand color, imagery,
  wording, or claims.
- The current homepage already has a darkened hero and dashboard carousel, but
  most later sections use light surfaces. Its styles are primarily in
  `src/app/pages/home.component.css`, while shared design tokens are in
  `src/styles.css`.
- The existing landing page contains approximately 14 major content blocks:
  the hero, partner logos, counters, benefits, ecosystem, challenges, showcase,
  comparison, testimonials, industries, pricing, resources, principles, and
  final CTA. Several blocks are rendered by child components.
- The existing `landingpage.md` brief specifies a light-mode direction. This
  request supersedes that direction for the homepage; update the brief if it is
  still intended to govern future implementation.

## Design goals

1. Make the homepage feel like one coherent, premium OptimaX experience.
2. Use dark surfaces to improve focus and product-image prominence, not as a
   blanket inversion that reduces readability.
3. Present the business proposition and product capabilities in a clear
   progression from discovery to evaluation to action.
4. Consolidate the existing homepage into exactly six top-level content
   sections without losing useful content, routes, or interactions.
5. Preserve responsive behavior, accessibility, and existing Angular patterns.
6. Alternate light and dark surfaces across the six homepage sections while
   keeping the shared navbar and footer consistently dark on every route.

## Visual direction

### Palette and surfaces

- Alternate full-width deep navy/charcoal and clean light neutral section
  backgrounds on the homepage. Start with the dark hero and maintain clear
  visual separation without adding decorative bands or disrupting the
  six-section structure.
- Use near-white text on dark sections and dark ink on light sections. Cards,
  tables, links, focus states, and muted copy must remain legible on each
  surface.
- Retain the approved OptimaX teal (`#36ADA3`) as the primary accent. Use it
  selectively for emphasis, interactions, focus states, and CTA treatment.
- Keep headings and secondary copy high-contrast on each surface: near-white
  and muted-light on dark sections, dark ink and slate on light sections.
- Use subtle borders and restrained shadows to separate content. Avoid
  excessive gradients, glowing effects, or decorative cards without a purpose.
- Verify text, button, focus, and disabled-state contrast; do not assume that a
  color combination is accessible based on appearance alone.

### Header and hero

- Use the same shared navbar on every route. Give it a dark navy, translucent
  treatment like the supplied OptimaX screenshot, with a subtle divider and
  one prominent conversion action. Keep it translucent while scrolling; do
  not switch to a solid or light scrolled state. Maintain legibility over
  different page content using sufficient tint, contrast, and backdrop blur.
- Use the same shared footer on every route, with the hero's dark palette,
  consistent text and link contrast, and no route-specific light variant.
- Remove the dashboard carousel from the hero. Center the hero headline,
  supporting proposition, and CTA group in the available width; use a bold,
  prominent headline with clear hierarchy.
- Place the existing dashboard preview carousel on the right side of the
  “What OptimaX ERP Solves” section. Do not duplicate the carousel in the
  hero. Preserve its existing slides, controls, accessible labels, and
  autoplay/pause behavior.
- Use one primary CTA and one secondary path at most. Keep visible keyboard
  focus and touch-friendly targets.
- The Native Teams reference’s split composition and trust-strip placement may
  inform hierarchy, but OptimaX’s own product identity and claims remain the
  source of truth.
- Present the trusted-logo strip immediately after the hero, using the
  approved partner logo image assets rather than text substitutes. Use a
  muted, semi-transparent treatment on a dark translucent surface so the
  logos read as understated proof, similar in hierarchy to the reference.
- Make the logo track full-bleed across the viewport, not constrained by the
  centered page-content container, and continuously slide it horizontally
  across the full screen width. Loop seamlessly without blank gaps or
  horizontal page overflow. Keep any trust statement or metrics separate
  from the moving track and show them only when verified.
- On reduced-motion preferences, stop the animation and show a static,
  responsive logo row. Provide meaningful accessible names for the logos and
  ensure any duplicated images used for a seamless loop are hidden from
  assistive technology.

## Required six-section information architecture

| # | Section | Content to consolidate |
|---|---|---|
| 1 | **Hero and trust — dark** | Center the bold hero proposition and CTA group; do not show the dashboard carousel here. Keep partner logos and counters in this section and render logo images in a muted, semi-transparent, full-viewport-width marquee directly after the hero. |
| 2 | **What OptimaX ERP Solves — light** | Use a two-column layout. Fit the heading, concise introduction, and all four existing problem/outcome rows in the left column. Remove the “Talk to our team” link from this block. Move the dashboard preview carousel from the hero to the right column, retaining its current slides and accessible controls. |
| 3 | **One connected platform — dark** | Consolidate the benefits feature carousel and ecosystem visualization. Present the eight modules as one organized platform showcase, with concise capability descriptions and existing module links. Animate the module cards from a compact center stack into a connected ring around the hub when the visualization enters view. |
| 4 | **See the product and evaluate fit — light** | Product video preview and comparison content. Lead with the demonstration and present the comparison in a compact, readable form, retaining access to the full information. |
| 5 | **Built for your business — dark** | Industry mosaic, relevant business principles, and customer proof. Keep industry links useful and include testimonials or numerical claims only when verified and approved. |
| 6 | **Explore and take the next step — light** | Pricing entry point, selected resource links, and final CTA. Organize these as clear paths for visitors who are ready to compare plans, learn more, or speak with the team. The final CTA is a full-bleed dark band within the light section. |

The six sections should be semantic content groups with a clear heading
hierarchy. Partner, counter, comparison, and testimonial components may remain
reusable components, but their wrappers must not introduce additional
top-level content sections. Use appropriate internal elements such as
`div`, `article`, or `aside` where a separate section landmark is not needed.

## Content and functionality requirements

- Preserve the current homepage’s meaningful copy, product information,
  industry links, pricing and resource destinations, and final conversion
  actions. Consolidate and edit for clarity rather than silently dropping
  content.
- Preserve existing Angular routing and meaningful homepage anchors, updating
  anchor targets as sections are reorganized.
- Configure and verify the OptimaXCloud overview, platform, integrations,
  solutions, migration, pricing, and documentation routes used by navbar,
  footer, and in-page links.
- Preserve the dashboard and benefits carousels, video-preview behavior,
  featured-resource data, and module links.
- Present the ecosystem modules in a deliberate, non-overlapping ring around
  the central hub after a single viewport-triggered reveal. Keep connectors
  decorative and accessible module links in a predictable source order.
- Keep the dashboard carousel in exactly one location: the right column of
  “What OptimaX ERP Solves”. Preserve carousel functionality after moving it.
- Keep the hero text centered and prominent without a dashboard visual.
- Keep the “What OptimaX ERP Solves” heading, introduction, and problem/outcome
  content fitted in the left column; omit its former “Talk to our team” link.
  Stack the columns cleanly on narrow screens without horizontal overflow.
- Retarget or remove scroll/reveal observers when their current section
  elements move; avoid observers pointing at removed or inappropriate targets.
- Verify customer testimonials, review counts, ratings, partner marks, and
  other proof claims before highlighting them. Do not present unverified
  statements as confirmed evidence.
- Continue to use real OptimaX product imagery where available; do not replace
  the dashboard preview with generic imagery just to imitate the reference.
- Use approved partner logo image assets in the trust strip. Preserve their
  aspect ratios and recognizable shapes; do not recreate or substitute logos
  with typed names. Keep the strip edge-to-edge on desktop and mobile while
  preventing the moving track from causing document-level horizontal
  overflow.
- Animate the trust logos in a seamless horizontal loop across the viewport.
  Respect `prefers-reduced-motion` by presenting a static alternative, and
  avoid duplicate screen-reader announcements if the loop repeats logo
  images.

## Implementation plan

1. Confirm the homepage-content scope, shared shell scope across all routes,
   and reconcile the earlier light-mode brief.
2. Define shared dark surface, text, border, accent, and interaction tokens
   for the navbar and footer, plus homepage-scoped tokens for dark and light
   sections. Avoid unintentionally changing unrelated route content.
3. Restructure the homepage template into the six content sections, retaining
   component behavior, links, IDs, and accessible names.
4. Alternate dark and light visual treatments across the six homepage
   sections, and apply the shared dark treatment to the navbar and footer on
   every route. Keep non-homepage route content unchanged.
5. Review and refine responsive layouts, contrast, content hierarchy, and
   motion preferences.
6. Run the existing Angular build and focused tests, then verify the homepage
   at mobile, tablet, and desktop widths and exercise its key interactions.

## Acceptance criteria

- The homepage `<main>` contains exactly six top-level content sections;
  navigation and global footer are excluded from the count.
- Existing homepage content and meaningful interactions are represented
  within the six sections, with no broken module, pricing, resource, or
  conversion links.
- The homepage's six top-level content sections alternate dark/light, starting
  dark and ending light, with legible foreground and interaction contrast.
- The palette uses OptimaX branding and does not unintentionally change the
  appearance of unrelated route content.
- The shared navbar and footer use the same dark theme on every route.
- The navbar remains dark and translucent while scrolling, without switching
  to an opaque or light background; its links, dropdowns, and CTA remain
  readable and keyboard-accessible over page content.
- The hero presents a bold, centered proposition and clear next action without
  the dashboard carousel.
- The light “What OptimaX ERP Solves” section uses a balanced two-column
  desktop layout: all problem/solution copy on the left, the existing
  dashboard carousel on the right, and a readable stacked layout on mobile.
- The trusted-logo strip uses partner logo images with a muted,
  semi-transparent treatment and moves continuously across the full viewport
  width; reduced-motion mode remains static and the page has no horizontal
  overflow.
- Text and interactive states remain legible and keyboard-accessible.
- The ecosystem reveal is brief, plays once, uses the brand teal for subtle
  hub-to-card connector lines, and never continuously rotates or loops.
- With reduced motion enabled, show the complete final module arrangement
  immediately without the center-stack or travel animation. At narrow widths,
  use a readable connected grid/list instead of forcing an overflowing orbit.
- The page works at 320, 375, 430, 768, 1024, 1280, 1440, and 1920px without
  horizontal overflow or overlapping content.
- Existing Angular build and focused tests pass; dashboard, feature, and video
  interactions continue to work.

## Implementation update — 2026-12-03

The homepage redesign is implemented. The homepage template now has six
top-level `<section>` elements. The hero, partners, and impact metrics share
the first section; the problem statement, four outcome rows, and dashboard
carousel share the second section; the platform ecosystem and benefits
carousel share a section; the product video and comparison share a section;
industries, testimonials, and principles share a section; and pricing,
resources, and the final CTA share the last section.

The partners, counter, comparison, and testimonials components now use
non-landmark wrappers when embedded on the homepage, preventing their content
from adding extra section landmarks. Existing carousel, video, comparison,
blog, route, and anchor behavior is retained. Homepage content styles are
scoped to the homepage; shared navigation and footer styling is scoped to the
shared shell.

### Verification

- Production Angular build passed. It reports existing optional-chain
  warnings in blog and forum templates.
- Browser verification confirmed exactly six `main > section` elements, no
  dashboard carousel in the hero, all four problem rows beside the dashboard
  on desktop, and the feature carousel within the platform section. Both
  carousel controls changed their active slide. The problem copy and dashboard
  stack on mobile without horizontal overflow.
- The focused homepage test command could not run because the existing
  `src/app/openai.service.spec.ts` imports `OpenaiService`, while
  `src/app/openai.service.ts` exports `OpenAIService`. Those unrelated files
  were not changed.
- Partner names and relationship claims were confirmed by the user on
  2026-12-03. Statistics, ratings, and testimonial claims remain unverified;
  confirm their accuracy before presenting them as substantiated performance
  claims or endorsements.

## Follow-up specification — trusted-logo marquee

The trusted section should be refined to match the reference’s understated,
full-width logo strip. Use the existing approved partner logo image assets
with a muted, semi-transparent treatment on a dark translucent background.
Place the strip immediately below the hero and let its moving track span the
entire viewport rather than the page’s centered content width.

The logos should travel continuously from one side of the screen to the
other in a seamless loop. On narrow screens the strip remains full-bleed and
must not introduce page-level horizontal scrolling. Honor reduced-motion
preferences with a static logo row, provide accessible logo names, and hide
visual duplicates from assistive technology. Keep partner and trust claims
subject to the verification requirement above.

### Implementation update — 2026-12-03

The trusted-partner component now displays locally stored official logo
images in a muted, semi-transparent marquee. Its track spans the full
available viewport width and loops continuously. Hover and keyboard focus
pause the motion; reduced-motion preferences show a static, wrapping logo
row. The duplicate visual track is hidden from assistive technology, while
the complete partner-name list remains available to screen readers.

The visual track currently includes 15 official logo assets. Five confirmed
partner names remain in the accessible name list but are not yet represented
by logo images because their official image assets were not available to the
implementation environment.

#### Verification

- Production Angular build passed with existing optional-chain warnings in
  blog and forum templates.
- Browser verification confirmed 15 loaded logo assets across the two
  duplicated tracks, continuous animation, a marquee width matching the
  viewport, and no horizontal overflow at 320, 375, 430, 768, 1024, 1440,
  and 1920px. Reduced-motion mode disables animation and displays one copy.
- The focused partner-component test is blocked by the existing
  `OpenaiService`/`OpenAIService` import mismatch in
  `src/app/openai.service.spec.ts`; the unrelated spec was not changed.

## Follow-up specification — shared dark navbar and footer

**Status: implemented — 2026-12-03.**

Apply the hero's deep navy/charcoal palette to the shared navbar and footer on
every route, including the homepage and internal pages. These are shared site
shell elements, not additional homepage content sections. Keep other route
content and its existing theme unchanged.

The navbar must remain fixed or sticky according to its existing behavior and
retain a dark, translucent background both at the top of the page and while
scrolling. Do not replace it with an opaque or light "scrolled" state. Use a
subtle tint/backdrop blur and divider so underlying content is visible without
sacrificing text, dropdown, focus, or CTA contrast. Keep its logo, navigation
items, dropdown behavior, responsive menu, and conversion action functional.

Use one shared navbar/footer style across routes rather than route-specific
copies or homepage-only overrides. The footer should keep its existing
content and links while using the same dark surface and accessible contrast
on every page. Route changes must not cause a flash of a differently styled
navbar or footer.

### Implementation update

The navbar now renders once in the application shell for all routes, and
route-level duplicates have been removed. The shared footer was already
mounted at the application root and remains unchanged. The navbar uses a
consistent translucent deep-navy background and blur at the top and during
scrolling; its dropdown surfaces use dark panels with readable text and
teal focus/active accents. Navigation menus close on route changes. A
homepage-only spacer rule preserves the hero-under-navbar composition, while
other routes retain space for the fixed navbar. Onboarding now fits below the
shared navbar.

### Verification

- Production Angular build passed; existing optional-chain warnings remain in
  blog and forum templates.
- Static verification confirms the application shell owns the navbar and
  footer, with no route-template navbar duplicates.
- Browser verification on the homepage, pricing page, and onboarding route
  confirmed one navbar and one footer per route, matching deep-navy footer
  surfaces, the same translucent navbar background before and after scrolling,
  no horizontal overflow at tested desktop/mobile widths, and six homepage
  content sections.
- Focused navigation tests could not execute because the existing
  `src/app/openai.service.spec.ts` imports `OpenaiService`, while the service
  exports `OpenAIService`.

### Acceptance criteria

- Every route renders the same dark-themed shared navbar and footer.
- The navbar stays translucent while scrolling and its content remains
  legible over both dark and light page content.
- Existing navigation, dropdown, mobile-menu, footer-link, and CTA behavior
  remains intact.
- Shared shell changes do not unintentionally darken non-homepage page
  content, and the homepage still contains exactly six top-level sections.
- Verify the shared shell at mobile, tablet, and desktop widths, including
  route changes and scroll states.

## Follow-up implementation — alternating homepage sections and cloud routes

**Status: implemented — 2026-12-03.**

The six homepage sections now alternate between dark and light surfaces,
starting with the dark hero and ending with the light pricing/resources
section. Dark sections retain near-white text; light sections use dark ink,
muted slate copy, white feature cards, and teal/dark-blue links and focus
states. The final conversion CTA uses a full-width dark band within the light
sixth section. Navbar and footer remain dark across every route.

OptimaXCloud navigation links previously pointed to valid-looking URLs, but
none of those URLs had entries in `app-routing.module.ts`. The wildcard route
therefore redirected every cloud destination to the homepage, and the cloud
component never received its required `cloudPage` route data. Added explicit
routes with the corresponding page data for overview, platform, integrations,
solutions, migration, pricing, and documentation.

### Verification

- Production Angular build passed with existing optional-chain warnings in
  blog and forum templates.
- Browser verification confirmed the six homepage sections alternate dark,
  light, dark, light, dark, light; the light-section headings, feature cards,
  comparison table, and CTA panel have the intended contrasting surfaces.
- At viewport widths 320, 375, 430, 768, 1024, 1440, and 1920px, the homepage
  retained six sections and had no horizontal overflow.
- Browser verification opened OptimaXCloud from its navbar menu, then used
  all seven OptimaXCloud sub-navigation links; each displayed its matching
  page heading and active navigation state. Trailing-slash URLs used by
  existing footer and in-page links also resolved.
- Focused Jasmine tests remain blocked by the unrelated
  `OpenaiService`/`OpenAIService` import mismatch in
  `src/app/openai.service.spec.ts`.

## Follow-up — consistent public-page layout system

**Status: implemented.**

### Scope and research

Apply the homepage's layout language to all public routes: home, product and
module pages, OptimaXCloud, pricing, industries, contact, blog, and community.
Keep each route's content, section order, and suitable dark/light sequence.
Do not redesign onboarding, blog administration, or authentication screens.
The shared navigation and footer remain the same components across routes.

The homepage audit at a 1440px viewport found full-width sections with
content-dependent heights of approximately 1103, 762, 1674, 2142, 2017, and
1636px. This supports a fluid-height system rather than forcing sections to
share a fixed height. Before alignment, the homepage used a 1280px rail and
104px section padding, global tokens used 1200px/1320px rails and 56–96px
spacing, module pages used 1180px, Cloud used 1200px, and older Tailwind pages
used varying gutters and vertical utilities.

Use fluid grids and shared max-width rails rather than fixed widths. Carbon's
2x Grid describes consistent gutters and an 8px spacing rhythm; MDN recommends
responsive layouts that reflow to the available viewport; WCAG 2.2 Reflow
requires content to work at 320 CSS pixels without two-dimensional scrolling
for ordinary content.

Sources: [Carbon 2x Grid](https://carbondesignsystem.com/building-blocks/foundations/2x-grid/overview),
[MDN: Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design),
and [WCAG 2.2: Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

### Shared layout rules

- Use a 1200px standard content rail, a 1280px wide rail for dashboards and
  feature layouts, and a 48rem reading rail for long-form text.
- Use the shared fluid page gutter (`clamp(16px, 4vw, 32px)`) and section
  spacing (`clamp(56px, 7vw, 96px)`); compact/mobile sections use
  `clamp(48px, 6vw, 80px)`.
- Public heroes use the existing 700px desktop minimum where appropriate.
  Hero and section heights remain content-driven; no fixed heights are added
  to ordinary content sections.
- Reuse the dark and light surfaces, readable text colors, borders, and teal
  accent already established by the homepage. Preserve contrast and any
  page-specific content grouping.
- Keep page-specific section order and interaction behavior. A dashboard or
  other wide visual may use the wide rail when content needs it.
- Keep layouts fluid at tablet/mobile sizes, with no horizontal scrolling at
  320 CSS pixels. Preserve focus visibility, semantic order, and reduced-
  motion behavior.

### Implementation

- Added public layout tokens for standard/wide/reading rails, gutters, section
  spacing, hero minimum, and light/dark surfaces. The dark hero token is
  scoped to public routes; onboarding and blog administration remain outside
  the route overrides.
- Aligned homepage sections and its comparison/counter child sections to the
  shared rails and spacing; retained the wider problem/dashboard layout.
- Aligned module-detail and OptimaXCloud content containers to the standard
  rail and shared gutters at desktop and mobile breakpoints.
- Normalized standard/wide Tailwind content rails and common section spacing
  for public legacy product, industry, contact, blog, and community routes.
- Kept route content and page-specific dark/light composition unchanged.

### Verification

- Production Angular build passed; existing optional-chain warnings remain in
  blog and forum templates.
- Browser checks at 1440px, 768px, and 320px covered the homepage, accounting,
  module detail, OptimaXCloud, pricing, contact, blog, industry, and community
  routes. No page-level horizontal overflow was observed.
- Confirmed the legacy accounting hero uses the shared dark surface and
  readable light heading, and its content rail is capped at 1280px.
- Corrected the pricing custom-builder grid and mobile CTA so they reflow
  without extending the page; comparison tables remain scrollable within
  their own wrappers.
- Shared navigation and footer remain present across the checked routes.

## Follow-up — site-wide ERP typography

**Status: implemented — 2026-12-03.**

### Research and decision

- IBM Carbon's typography system uses IBM Plex and distinguishes compact,
  task-focused “productive” styles for product interfaces from more expressive
  styles for marketing. That balance suits an ERP spanning dense workflows and
  public product pages.
- IBM describes Plex as a global, versatile typeface. Use **IBM Plex Sans** as
  the single site-wide family for clear, neutral interface and body text;
  preserve monospace only for code samples.
- Sources: [Carbon typography guidance](https://carbondesignsystem.com/building-blocks/foundations/typography/overview/),
  [IBM Plex](https://www.ibm.com/plex/), and
  [IBM Plex Sans on Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Sans).

### Implementation

- Set IBM Plex Sans as the shared typography token, load weights 300–700 with
  `font-display: swap`, and align Tailwind's sans stack.
- Removed the onboarding page's separate Roboto Slab override and updated the
  standalone deployment guide to use the same family. Form controls inherit the
  shared font; code remains monospaced.

## Follow-up — connected-platform module reveal

**Status: implemented.**

Update the ecosystem visualization in the dark “One connected platform”
section. Preserve the existing central OptimaX hub, all eight module cards,
their descriptions, icons, and destinations. The settled desktop composition
should remain an organized ring similar to the supplied reference image.

### Research and motion direction

- Material Design describes motion as a way to make interfaces expressive and
  easier to understand. Use it here to explain the relationship between the
  central ERP hub and its connected modules, not as decoration or continuous
  ambient motion.
- W3C guidance for WCAG 2.3.3 says non-essential motion triggered by
  interaction should be disableable. MDN documents `prefers-reduced-motion`
  as the mechanism for detecting a user's system preference and replacing or
  removing motion.
- Sources: [Material Design motion](https://m3.material.io/styles/motion/overview),
  [W3C: Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html),
  and [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).

### Required behavior

- Before the visualization enters the viewport, arrange the cards as a compact
  stack centered on the hub; keep the central logo and hub label recognizable.
- When a meaningful portion of the visualization enters view, trigger the
  reveal once: keep the hub stationary, fan the eight cards outward to fixed,
  evenly spaced compass positions, and draw a connector from the hub to each
  card. Let the lines appear from the hub outward as the cards move; use a
  short, staggered ease-out rather than spinning the orbit or bouncing cards.
- Use the OptimaX teal accent with restrained glow/brightness so connectors
  are vivid against the dark section but do not compete with labels. Keep
  connectors behind the cards and hub, prevent them crossing through text,
  and mark the decorative connector layer as hidden from assistive technology.
- Use a one-time viewport observer and disconnect or unobserve it after the
  reveal. Do not replay the animation on every scroll, continuously rotate
  the orbit, or cause layout shifts while it runs.
- Preserve logical DOM and keyboard order for the eight module links. The
  transition must not leave overlapping cards focusable in a way that hides
  the focused item; after the reveal, every card must have a visible focus
  indicator and an unobstructed hit target.
- On narrow screens, replace the radial end-state with a compact, readable
  grid or vertical arrangement connected to the hub. Keep the hub first in
  reading order, retain the reveal relationship, and avoid horizontal
  scrolling or overlapping cards.
- Under `prefers-reduced-motion: reduce`, skip the collapsed stack and all
  travel/draw effects; render the complete final arrangement and static
  connectors immediately.

### Implementation notes

- The desktop cards begin in a compact cluster around the stationary hub.
  A one-time `IntersectionObserver` reveals their compass positions while
  eight decorative SVG connectors draw outward. Keyboard focus also triggers
  the reveal so a focused card is never left obscured.
- On narrow screens the cards stay in a two-column reading-order grid, with a
  central connector spine and short branches rather than a cramped radial
  layout. Reduced-motion preferences render the final arrangement and static
  connectors without waiting for the observer.

### Acceptance criteria

- All eight module cards begin as one compact visual cluster around the hub,
  then resolve into distinct, non-overlapping positions when the ecosystem
  enters view.
- Each card has a visible brand-accent connector to the central hub in the
  settled state; lines stay behind content and are not announced by screen
  readers.
- The reveal is one-shot, short, and motion-preference aware; no continuous
  orbit/spin remains.
- Module content, links, focus order, and touch targets remain usable before,
  during, and after the animation.
- Mobile/tablet layouts remain readable and free of horizontal overflow; the
  reduced-motion layout displays every module without animation.

## Follow-up specification — centered hero and problem/dashboard layout

**Status: implemented — 2026-12-03.**

Update the hero and the “What OptimaX ERP Solves” content while retaining the
six-section architecture and alternating section themes:

- In the dark hero, remove the dashboard preview carousel. Center the headline,
  supporting copy, and CTA group horizontally, and make the headline bold and
  visually prominent. Keep the existing hero wording and CTA destinations
  unless separately approved.
- Move the existing dashboard carousel to the right side of the light
  “What OptimaX ERP Solves” section. Reuse its current dashboard slides,
  controls, accessible labels, and behavior; do not render a duplicate in the
  hero.
- Use the section's left column for the exact heading “What OptimaX ERP
  Solves”, its concise introductory copy, and all four existing
  problem/outcome rows. Ensure the content fits the column without clipping
  or crowding. Remove the “Talk to our team” link from this section.
- Move the existing “Get to know OptimaX” feature carousel content into the
  dark “One connected platform” section alongside the ecosystem visualization,
  preserving its slides, links, and controls.
- On narrow viewports, stack the copy/problem list and dashboard carousel in
  a clear reading order, retain usable carousel controls, and prevent
  horizontal overflow. Keep the hero proposition centered at mobile sizes.

### Acceptance criteria

- The hero contains centered, bold text and its existing CTA group, with no
  dashboard carousel.
- The “What OptimaX ERP Solves” section displays all four problem/outcome
  rows and introductory copy on the left, no “Talk to our team” link, and the
  existing dashboard carousel on the right at desktop widths.
- Enlarge the dashboard preview to use the available right-column space and,
  where desktop dimensions allow, align its height with the full problem list.
  Keep the entire dashboard visible without cropping or distortion.
- Dashboard carousel slides, controls, accessibility, and behavior continue
  to work after moving; the benefits carousel remains available in the
  connected-platform section.
- The six top-level section count and dark/light alternation remain intact,
  with responsive layouts free of horizontal overflow.

### Implementation and verification

- Moved the existing dashboard carousel from the hero into the right column
  of “What OptimaX ERP Solves”; kept its images, accessible labels, selectors,
  and autoplay pause behavior.
- Centered and emphasized the hero copy and CTA group. Consolidated the
  problem introduction and all four outcomes in the left column, removing the
  section-specific contact link.
- Moved the existing benefits carousel alongside the ecosystem content in the
  dark connected-platform section, preserving its controls and feature links.
- Expanded the problem section's desktop content width and made the dashboard
  preview fill the right column vertically while preserving its full image;
  narrower layouts retain a wide, stacked dashboard.
- Production Angular build passed, with existing optional-chain warnings in
  blog and forum templates. Browser checks confirmed six sections, both
  carousel controls working, and no horizontal overflow at 320, 375, 430,
  768, 1024, 1440, and 1920px.
- Focused Jasmine tests remain blocked by the unrelated
  `OpenaiService`/`OpenAIService` import mismatch in
  `src/app/openai.service.spec.ts`.

## Follow-up — consistent public hero backgrounds and Cloud menu icons

**Status: implemented.**

Use the shared near-black public hero surface (`--public-dark-background`)
across public page heroes instead of route-specific light, blue, or gradient
backgrounds. Keep the homepage's established image-backed hero unchanged.
Ensure the Insights hero heading and copy retain readable dark-surface
contrast; industry hero imagery remains available in its foreground visual.

Use the same tinted icon-tile background and hover treatment for OptimaXCloud
desktop dropdown icons as for the product-menu icons. Keep the existing Cloud
navigation structure, links, and mobile-menu treatment.

### Implementation and verification

- Normalized public `.site-hero` backgrounds to the shared dark surface.
- Updated the Insights hero foreground colors for dark-background contrast
  and removed the separate industry background overlays while retaining its
  foreground image.
- Matched the Cloud dropdown icon tiles to the existing product-menu
  `customBlue` tint and hover fill.
- Production Angular build passed with the existing optional-chain warnings
  in blog and forum templates.
- Browser computed-style checks confirmed the Cloud, contact, pricing,
  accounting, industry, and Insights hero backgrounds use the same `#080b10`
  surface; the industry background overlays are hidden while its foreground
  image remains, and the Insights heading and copy use readable light colors.
- Browser checks confirmed the Cloud dropdown icon tile and product-menu
  icon tile use the same default background color.

## Follow-up — consistent public-page CTA styling

**Status: implemented.**

Standardize public conversion CTAs to match the shared navbar's “Request a
demo” button: a light surface, dark bold text, capsule corners, consistent
40px minimum height, and teal hover treatment. Apply this to primary and
secondary CTAs across the homepage, product/module pages, OptimaXCloud,
pricing, contact, industry pages, and the shared footer. Preserve each
button's destination, label, icon, keyboard focus, and disabled behavior.
Keep onboarding and blog/community workflow controls outside this styling.

### Implementation and verification

- Added shared navbar CTA tokens and used them for both the navbar button and
  public page CTAs.
- Scoped the CTA treatment to public conversion actions, including hero,
  section, pricing, contact-form, and footer actions. Updated homepage-specific
  button rules to use the same tokens.
- Production Angular build passed with existing optional-chain warnings in
  blog and forum templates.
- Browser computed-style checks on the sales module page, OptimaXCloud,
  pricing, contact, industry, homepage, and footer confirmed the CTAs match
  the navbar's background, text color, radius, minimum height, and typography.

## Follow-up — public text contrast and hero consistency

**Status: implemented.**

Keep public dark-hero headings near-white, supporting copy muted and readable,
and eyebrow labels on the teal brand accent. Ensure module and Cloud
breadcrumbs remain readable on dark surfaces. On light homepage sections,
use dark readable text rather than inheriting dark-hero colors.

### Implementation and verification

- Standardized public hero heading, supporting-copy, eyebrow, and breadcrumb
  colors. Legacy product hero copy uses the same muted text token as other
  public page families.
- Corrected caption and text-link contrast in the homepage's light pricing
  panel, and aligned its CTA with the shared navbar treatment.
- Production Angular build passed with existing optional-chain warnings in
  blog and forum templates.
- Browser computed-style checks across product/module, Cloud, pricing,
  contact, industry, blog, and community hero families confirmed readable
  text colors and consistent dark hero surfaces.