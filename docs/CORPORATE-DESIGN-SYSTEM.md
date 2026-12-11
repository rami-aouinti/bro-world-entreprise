# Corporate Design System V2
## Foundations
The existing CMS appearance snapshot remains authoritative for primary, secondary, dark primary, dark secondary, brand name, font and corner radius. Neutral colors and contrast calculation live in app/design/tokens.ts and feed Material UI and CSS variables. Existing CSS fallbacks preserve static rendering before hydration.
## Public primitives
Use CorporateSection, SectionHeading, CorporateGrid and CorporateCard from app/design/primitives.tsx. Use CorporateAction for internal primary/outlined CTAs; native links styled with primary/secondary remain supported for existing pages. Use bw-text-link for inline editorial links. The SCSS layer app/design/corporate.scss defines spacing, card, action and typography conventions. Existing public class names are supported during incremental migration. Product-specific marks retain distinct identities.
## Layout
1200px content width, responsive 3/2/1 column grid, 44px minimum primary/secondary CTA height, spacing scale 4/8/12/16/24/32/48/64px. Use one h1 per page, h2 for sections and h3 for cards. Prefer informative content, real screenshots and verifiable claims; do not invent customer logos or testimonials.
## Validation
Website CI builds the static site, checks SEO and runs Chromium smoke tests. CMS values remain validated server-side; arbitrary custom palette colors may still need manual contrast checks for text on neutral surfaces. This is a foundation, not a full WCAG audit. Do not enable automatic deployment; existing production release verification remains mandatory.
