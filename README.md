# Learen — polished static frontend (Phase 1)

Standalone HTML5/CSS/JavaScript. Open index.html directly or run `python -m http.server 8000` and visit http://localhost:8000. No WordPress, Elementor, Node build or server dependencies. Google Fonts are optional online resources; local Arial fallback is provided.

## Scope
- 11 main pages plus 22 standalone reusable section previews and component catalog.
- Homepage composition follows the supplied original demo screenshots: hero, three service cards, welcome/stats, categories, courses, testimonials, news, progress, booking, footer.
- Consistent spacing, responsive grids, original Learen green/coral palette, card treatments, form layout, dropdown/mobile navigation, search/filter, testimonial controls, FAQ and gallery dialog.
- Clean semantic reconstruction from the previous HTML structure, not an exact export of Elementor markup or all its widget settings. Secondary pages use reusable patterns; visual matching has not been browser-verified.
- Image slots deliberately use original local SVG placeholders. See docs/IMAGE-PLAN.md and docs/image-requirements.json. No purchased archive, screenshots, demo photography or HRM data committed to this public repository.
- Demo names, statistics, prices, news and contact info are placeholders, not CDIP facts. Links to policies/social pages, videos, forms and course details are demo navigation only; backend integrations, actual policy pages, media and CDIP branding are deferred.

## Next phase
Approve layout; generate and place images; then apply approved CDIP branding and integrate into Laravel. Replace demo content with verified organizational information. Verify browser rendering at desktop/tablet/mobile before release.
