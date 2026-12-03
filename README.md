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

## Motion system (Phase 2)
Native CSS keyframes, IntersectionObserver and requestAnimationFrame power hero entrances, one-time scroll reveals, staggered cards, number counters, progress bar fills, testimonial transitions, navigation/dialog entrances, hover/focus/press feedback and a reading progress line. No third-party JS animation dependency. Content stays available without animation support; reduced-motion users receive the static presentation. Animations are shared across pages and component previews.

Manual browser QA: check homepage at 1440, 768 and 390px; scroll through all sections; check filtered courses, FAQ, gallery dialog, mobile nav, keyboard focus and reduced-motion preference. Motion behavior has not yet been visually verified in a browser.

## Generated image integration
The first ten image slots are ready for local WebP assets. Copy the ten WebP files into `assets/images/` preserving filenames. The shared site script detects these prepared assets, loads them near the viewport and replaces their placeholders after successful loading. Missing assets retain their placeholders. No HTML edits are needed for these ten files. Other image slots remain unchanged. The files themselves must be added separately before the image batch is complete.

## Category artwork
Extract `Learen-Category-Icons.zip` into the repository root (archive contains `assets/images/`). Four current Featured Categories automatically use the new artwork when present, with original SVG fallback. Four additional assets are reserved. No HTML editing required. Browser visual QA pending.

## Profile artwork
Extract `Learen-Profile-Portraits.zip` into the project root. Existing course avatars, testimonial avatars and instructor profiles use the six included images automatically. AI-generated portraits are fictional, not images of the existing demo names; replace demo identities and testimonials before production use. Missing assets retain the existing fallback.

## Blog and latest news artwork
Extract `Learen-News-Images.zip` into the project root. The three existing news card image slots load the matching WebP files automatically; no HTML edits are needed. AI-generated scenes are illustrative rather than actual event photography.

## Support and decoration artwork
Extract `Learen-Support-Decor-Assets.zip` into the project root. FAQ and Contact share the support illustration, and four section backgrounds automatically load the decorative assets when present. Mobile layouts suppress background artwork. Existing fallbacks remain.

## Footer and banner artwork
Extract `Learen-Footer-Decor-Assets.zip` into the project root. Footer and banner artwork loads automatically when present, with desktop-only placement outside text content. The prior footer SVG fallback remains. Browser visual review is pending.

## Alternative hero, About and Services artwork
Extract `Learen-About-Services-Images.zip` into the project root. Six existing photo slots load automatically, without HTML changes. Contact-sheet crops are prototype assets; consider higher-resolution individual generations for large hero or desktop displays. Browser visual review remains pending.

## Gallery artwork
Extract `Learen-Gallery-Images.zip` into the project root. The nine existing gallery image slots load automatically. Existing lightbox behavior is retained. This completes generation of all 56 assets in the current manifest; repository availability of the final nine assets must be confirmed after upload. Browser visual QA and approved CDIP branding/content remain separate tasks.

## Motion V2 — expanded scroll entrances

The original purchased Elementor Home and Home 2 settings use fade-in-up/down/left/right, zoom, rotation, roll-in and staggered delays. The standalone frontend now adapts those effects into widget-level headings, CTAs, photo entrances, grid/card cascades, statistics, form fields and footer reveals. Rotation is deliberately restrained to 6 degrees, not a full roll. Desktop browsers supporting CSS view timelines also receive subtle scroll-linked photo movement and decorative reveals. Mobile motion is lighter; reduced-motion and print disable animations. Native scrolling is unchanged. No new dependencies or HTML layout changes. Existing 56 generated assets and interactions are retained. JavaScript parsing and targeted checks are performed; browser visual testing and precise original-demo matching remain separate QA tasks.
