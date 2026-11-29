# R2 SEO review: /true/

SCORE: 9/10
SIGN-OFF: yes

Verdict: /true/ is clean for search. One h1, lang=en, unique title and description, self canonical, correct OG card with alt, CollectionPage JSON-LD, one sitemap entry, and RSS still carries essays only (25 items, none from /true/). All 199 items are in the served HTML, so no content depends on client-side rendering.

## Checked (built output)
- title: "Things that are true · Ganis Angger Atmawarin" (45 chars)
- meta description: 119 chars, unique
- canonical: https://ganisatmawarin.com/true/
- og:image og-default.png 1200x630, alt "Things that are true"; twitter:card summary_large_image
- h1 count: 1; html lang=en
- JSON-LD: one CollectionPage block, valid
- sitemap.xml: /true/ listed once; robots.txt allows all and points to sitemap
- index.xml: 25 items, no /true/ entries
- Home links to /true/#true-1..3 resolve to ids that exist on /true/
- netlify.toml: no redirect catches /true/

## MUST-FIX
None.

## NICE-TO-HAVE
1. Old home anchors /#true-4 to /#true-20 no longer exist. Fragments are not sent to the server, so a 301 is impossible. Optional: in assets/js/global.js, on the home page, if location.hash matches /^#true-(\d+)$/ and the element is missing, call location.replace("/true/" + location.hash). Low value; external links to those anchors are unlikely.
2. layouts/partials/schema.html: add "description" (.Params.description | plainify) to the generic CollectionPage dict so /true/ and other list pages carry it.
3. Optional: a dedicated OG image for /true/ (set `image:` in content/true/_index.md). The default card is acceptable.
