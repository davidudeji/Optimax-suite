# Website Audit and Landing-Page UI Standard

**Audit date:** 2026-12-07  
**Project:** OptimaX Suites marketing and product website  
**Status:** Audit complete; initial remediation verified; page-family alignment remains  
**Reference standard:** the current homepage at `/`

## Purpose

Use the homepage as the visual and interaction standard when refactoring the
rest of the website. Align the design language, not every page's layout:
preserve each route's content, information architecture, product interactions,
and specialized workflows. This document replaces the empty landing-page
brief as the implementation reference. The older `design-audit.md` contains
historical findings and implementation notes that must be rechecked against
the current source before they are treated as current.

## Audit scope and confidence

Reviewed the Angular route table, app shell, root document, global styles,
navigation/footer, and templates for the homepage, product pages, pricing,
OptimaXCloud, contact, industries, onboarding, blog, and community. Ran the
local development build and exercised all 31 declared route patterns in the
browser. Checked the 320px viewport across those routes and 375, 768, 1024,
and 1440px on 11 representative routes.

This is a route, source, visual, and responsive audit—not a full WCAG
conformance audit, backend/integration test, content/legal approval, or
production performance review. Example slugs used for blog/community routes
were not guaranteed to exist in connected data.

## Current route and shell inventory

The Angular router declares 31 route patterns:

- **Home:** `/`
- **Onboarding:** `/get-started`
- **ERP pricing:** `/pricing`
- **OptimaXCloud:** `/optima-xcloud` plus `/platform`, `/integrations`,
  `/solutions`, `/migration`, `/pricing`, and `/documentation` beneath it
- **Products:** `/pos`, `/hr`, `/accounting`, `/procurement`, `/expense`,
  `/crm`, `/inventory-management`, `/sales-management`, `/vendor-management`
- **Blog and administration:** `/blog`, `/blog/:slug`,
  `/blog/admin/login`, `/blog/admin`, `/blog/admin/new`
- **Contact and industries:** `/contact`, `/industries/:slug`
- **Community:** `/community`, `/community/verify`, `/community/new`,
  `/community/category/:slug`, `/community/thread/:slug`

`AppComponent` mounts navigation and the site footer around the router outlet,
so both are shared across public routes, onboarding, and blog-admin routes.
Blog admin routes are guarded; unauthenticated visits to `/blog/admin` and
`/blog/admin/new` redirect to `/blog/admin/login`. Unknown routes now render a
branded, `noindex` not-found page; invalid industry slugs route there as well.

## Homepage design language to preserve

Treat the existing homepage as the source of truth for shared visual
decisions:

- Dark navy, image-led hero with a clear, large headline and restrained teal
  emphasis.
- A small, consistent set of high-contrast calls to action; light buttons with
  dark text work well on the dark hero.
- Spacious, readable content sections with alternating light surfaces,
  consistent content widths, and clear heading hierarchy.
- Simple cards, subtle borders, rounded controls, and purposeful use of motion.
- Shared IBM Plex Sans typography and the existing global color, type, spacing,
  and radius tokens.
- Shared navigation/footer, visible focus states, and mobile navigation.

Current global tokens include navy `#07071D`, interactive blue `#232F72`,
sea blue `#2F578A`, teal `#36ADA3`, page surface `#F3F6FB`, and IBM Plex Sans.
Use these existing tokens as the initial palette; only revise them through an
explicit design decision. Preserve page-specific composition when it supports
the task: the Cloud product pages, pricing builder/comparison, editorial
content, and onboarding flow should not be flattened into copies of the home
page.

## Verified findings and priority

### P0 — Correct the root document before visual refactoring (completed)

The stray text before `<!doctype html>` has been removed. Browser verification
confirms the document now uses standards mode (`CSS1Compat`) and does not render
the stray prefix.

### P1 — Establish consistent, accessible shared styling

1. **Legacy color and component drift:** the homepage/global tokens use navy,
   blue, and teal, while numerous product/contact/industry/blog templates
   still hard-code bright green (`#2EB270`, `#47E797`), blue-green
   (`#2e6276`), charcoal (`#272725`), and independent surface colors. A source
   scan found roughly 980 color/gradient declarations across 73 component CSS
   files. Consolidate shared decisions into tokens and shared patterns; avoid a
   mechanical replacement of every page-local value.
2. **Text contrast on legacy actions:** legacy `#2EB270`/`#47E797` primary
   classes now map to the shared blue action and hover colors with white text.
   The shared override that flattened primary and secondary controls to one
   pale style has also been corrected. Browser checks confirm the contact
   submit action renders blue with white text and a distinct hover state; keep
   checking every control state during the page-family pass.
3. **Typography and control drift:** global styles declare IBM Plex Sans and
   common type/spacing/radius tokens, but templates frequently use individual
   Tailwind sizes, colors, and rounded-card treatments. Make shared hierarchy,
   spacing, buttons, form controls, and focus rings consistent while retaining
   tailored content layouts.

### P1 — Repair route identity and content integrity

1. **Route metadata (initial remediation complete):** a shared SEO service
   now updates route-specific titles, descriptions, canonical URLs, and social
   metadata. Dynamic blog/industry routes retain component-derived metadata;
   onboarding, admin, and not-found states are `noindex`. Continue verifying
   metadata coverage as page families are migrated.
2. **Marketing claims need evidence review:** industry data includes precise
   outcome percentages and an “uptime guaranteed” claim. Other templates state
   “zero data loss,” implementation in two weeks, hundreds/990+ customers,
   and a 14-day free trial. Confirm each claim, its scope, and evidence with
   the business owner before carrying it into a refreshed design. Do not
   strengthen, generalize, or convert claims into badges/certifications during
   visual cleanup.
3. **Placeholder and legacy links:** a source scan found 27 hash-prefixed href
   references. Some are intentional in-page anchors; others are `#`
   placeholders, including app-store badges and links in older/unmounted
   templates. Inventory runtime usage before changing them. Replace a
   placeholder only with a verified destination; do not invent store, policy,
   or product URLs.
4. **Not-found behavior (completed):** unknown routes now show a branded
   recovery page, preserve the requested URL, and apply `noindex,follow`.
5. **Empty data routes:** the unmatched blog post and community category/thread
   examples used during smoke testing did not show a page-level heading in
   the short browser snapshot. Confirm the loading, empty, and not-found
   states with valid and invalid data before restyling; each state should give
   the user an understandable next step.

### P2 — Align page families without erasing their purpose

- **Product pages:** align hero typography, section rhythm, cards, CTAs, and
  forms to the homepage tokens. Keep product-specific demonstrations and
  feature content.
- **Pricing:** retain plan selection, comparisons, package builder, FAQs, and
  pricing disclosures. Use shared controls and responsive table treatment.
- **OptimaXCloud:** retain its own page hierarchy and conceptual/availability
  qualifications while sharing the main site's typography, spacing, actions,
  and focus behavior.
- **Contact and industries:** align their hero/forms and CTA states. Confirm
  industry-specific proof points before presenting numerical stats.
- **Blog/community:** align typography, surfaces, links, metadata, loading and
  empty states; preserve editorial, discussion, and account interactions.
- **Onboarding/admin:** treat as task-focused application flows, not marketing
  landing pages. Keep the shared brand and accessibility primitives, and
  decide deliberately whether these routes should use the full marketing
  navigation/footer.
- **Shared shell:** keep a single source for the live navigation/footer.
  Identify deprecated components and templates before spending effort on
  styling them; do not accidentally revive legacy footer or mobile-nav code.

## Responsive and runtime baseline

- No document-level horizontal overflow was observed at 320px across the 31
  route-pattern visits.
- No document-level horizontal overflow was observed at 375, 768, 1024, or
  1440px on the 11 sampled routes: home, pricing, POS, accounting, inventory,
  OptimaXCloud overview, contact, retail industry, blog, community, and
  onboarding.
- This updates the older `design-audit.md` report: its pricing and retail
  overflow findings did not reproduce on the current source/build. Follow-up
  checks after restoring standards mode found no document overflow at 320px or
  375px on home, pricing, contact, OptimaXCloud, inventory, onboarding, and
  not-found routes.
- The homepage mobile view showed the responsive menu and a third-party chat
  widget near the lower viewport. Include the widget in mobile overlap checks,
  especially around primary content and fixed controls.
- The development server compiled successfully. Angular emitted optional-chain
  template warnings in blog/community pages; browser runtime also emitted
  reactive-form `disabled`-attribute warnings. These are recorded as baseline
  cleanup candidates, not part of this visual-spec change.

## Recommended implementation sequence

1. **Document correctness (complete):** removed the leading stray text,
   restored standards mode, and reran responsive checks.
2. **Design-system contract (in progress):** document and adopt homepage tokens for
   typography, color, spacing, content widths, surfaces, borders, radii,
   buttons, forms, focus, and motion. Define contrast-safe action states.
3. **Metadata and routing (initial remediation complete):** implement
   consistent per-route metadata and a deliberate not-found experience;
   validate guard and deep-link behavior.
4. **Shared shell and primitives:** refactor navigation, footer, links,
   buttons, cards, and form styles once. Resolve whether onboarding/admin need
   a reduced shell before changing their layout.
5. **Page-family migration:** update product pages first, then pricing,
   contact/industries, Cloud, and blog/community in reviewable groups.
   Preserve existing routes, content, workflows, and interactions.
6. **Content/link verification:** replace only confirmed placeholder links and
   validate all quantitative marketing/product claims with their owners.
7. **Quality pass:** build, run focused tests, audit keyboard and focus
   behavior, calculate color contrast, verify empty/error/loading states, and
   inspect route families at 320, 375, 768, 1024, 1440, and 1920px.

## Acceptance criteria for the refactor

- The root document starts with a valid doctype and runs in standards mode.
- Public routes use the homepage's shared visual language without losing
  route-specific information architecture or functioning interactions.
- Shared typography, colors, spacing, surfaces, buttons, and focus states use
  the agreed tokens; normal text meets WCAG AA contrast.
- Each public route has accurate page metadata; unknown routes and unavailable
  content have explicit, useful states.
- No placeholder links remain in user-visible journeys; unknown destinations
  are confirmed rather than guessed.
- Business/product claims are owner-approved and qualified appropriately.
- No horizontal overflow or fixed-widget obstruction at the agreed mobile,
  tablet, and desktop widths; keyboard navigation and reduced-motion behavior
  remain usable.
- Build and focused regression checks pass, with any remaining baseline
  warnings documented separately.

## Initial implementation update

- Removed the stray text before the doctype in `src/index.html`; the browser
  now reports standards mode (`CSS1Compat`) and the prefix is no longer
  rendered.
- Added a shared SEO metadata service and route-specific metadata for the
  marketing, contact, blog, community, and onboarding routes. OptimaXCloud and
  module-detail pages now use the same service as the rest of the site.
- Replaced the catch-all redirect with a branded not-found page. Invalid
  industry slugs now lead to that page instead of displaying retail content.
- Mapped legacy green primary-action classes onto the shared blue action
  palette, preserving white text and the shared hover treatment.
- Corrected the shared action override so primary/secondary classes retain
  their intended hierarchy instead of inheriting the same low-emphasis fill.
  Verified contact CTA default/hover colors and homepage, Cloud, and product
  hero treatments in the browser.
- Added a screen-reader-only onboarding page heading and corrected the
  contact-page account-start CTA label to match its `/get-started` destination.
- The branded 404, route-specific metadata, and the sampled 320px/375px routes
  were rechecked in the browser; no document-level overflow was observed.
- The final production build passed after the latest style/accessibility
  changes. Angular's existing optional-chain warnings remain. Focused Karma
  tests are blocked before execution by the pre-existing
  `openai.service.spec.ts` import mismatch (`OpenaiService` vs exported
  `OpenAIService`); that unrelated test was not changed. Existing
  optional-chain and reactive-form warnings remain.