# Image production plan

Phase 1 preserves original Learen colors and uses labeled local placeholder artwork. Generate approved, consistent photographs after layout approval. Do not portray AI-generated fictional people as actual CDIP employees or testimonials. Do not upload purchased source archives or stock photos unless the applicable license permits it.

| File | Placement | Ratio | Suggested size | Brief |
|---|---|---|---|---|
| `hero-trainer.webp` | Hero · confident professional educator | 6:5 | 1440 × 1200 | Confident educator in warm yellow or neutral clothing, books or tablet, dark chalkboard backdrop, subject centered for geometric crop. |
| `welcome-learner.webp` | Welcome · learner using laptop | 1:1 | 1200 × 1200 | Smiling adult learner using a laptop in a bright training or library setting, centered, warm natural light. |
| `course-python.webp` | Course · Technology | 4:3 | 960 × 720 | Technology learners collaborating at a laptop. |
| `portrait-linda-bacote.webp` | Linda Bacote · portrait | 1:1 | 512 × 512 | Professional fictional headshot, neutral background, centered face, consistent soft lighting. |
| `course-business.webp` | Course · Business | 4:3 | 960 × 720 | Professional working at a laptop with marketing analytics. |
| `portrait-jane-cooper.webp` | Jane Cooper · portrait | 1:1 | 512 × 512 | Professional fictional headshot, neutral background, centered face, consistent soft lighting. |
| `course-lifestyle.webp` | Course · Life Style | 4:3 | 960 × 720 | Two adult learners discussing a tablet and online content. |
| `portrait-martin-scorsese.webp` | Martin Scorsese · portrait | 1:1 | 512 × 512 | Professional fictional headshot, neutral background, centered face, consistent soft lighting. |
| `course-language.webp` | Course · Language | 4:3 | 960 × 720 | Educator at a whiteboard during an adult language class. |
| `portrait-jessica-hische.webp` | Jessica Hische · portrait | 1:1 | 512 × 512 | Professional fictional headshot, neutral background, centered face, consistent soft lighting. |
| `course-design.webp` | Course · Art & Design | 4:3 | 960 × 720 | Creative professional using design tools at a desk. |
| `portrait-devon-lane.webp` | Devon Lane · portrait | 1:1 | 512 × 512 | Professional fictional headshot, neutral background, centered face, consistent soft lighting. |
| `course-science.webp` | Course · Science | 4:3 | 960 × 720 | Adult science trainer demonstrating a simple safe laboratory activity. |
| `portrait-degrass-tyson.webp` | deGrass Tyson · portrait | 1:1 | 512 × 512 | Professional fictional headshot, neutral background, centered face, consistent soft lighting. |
| `testimonial-learners.webp` | Testimonials · collaborative learners | 1:1 | 1200 × 1200 | Two adult learners smiling together while holding a tablet, authentic classroom setting, centered subjects. |
| `news-coding.webp` | News · Javascript | 4:3 | 960 × 720 | Students collaborating on a coding exercise at a computer. |
| `news-workshop.webp` | News · Development | 4:3 | 960 × 720 | Two adult professionals working through course materials at a training workshop. |
| `news-data-science.webp` | News · Data Science | 4:3 | 960 × 720 | Adult instructor explaining data analysis to a colleague in a modern classroom. |
| `learning-progress.webp` | Learning progress · tablet learners | 1:1 | 1200 × 1200 | Two adult learners focused on a tablet, natural warm light, dark neutral classroom backdrop. |
| `hero-alternate.webp` | Alternate hero · collaborative learning | 6:5 | 1440 × 1200 | Small group of adult learners in a modern classroom; subject centered for collage mask. |
| `why-learning.webp` | Why learn · training group | 1:1 | 1200 × 1200 | Group of adult learners participating in a professional training workshop. |
| `about-teacher.webp` | We Will Help You To Learn Easily With The Guidance Of A Professional Teacher | 1:1 | 1200 × 1200 | Professional trainer mentoring adult learners in a modern training room. |
| `services-learning.webp` | Every Child Deserves The Chance To Learn | 1:1 | 1200 × 1200 | Welcoming educational environment with learners and a teacher. |
| `services-beginner.webp` | The expert in anything was once a beginner | 1:1 | 1200 × 1200 | Adult beginner practicing a new skill with an instructor. |
| `services-pleasure.webp` | What we learn with pleasure we never forget | 1:1 | 1200 × 1200 | Engaged adult training participants collaborating at a table. |
| `gallery-1.webp` | Workshop discussion | 4:3 | 1200 × 900 | Workshop discussion in an authentic adult education environment, natural light. |
| `gallery-2.webp` | Instructor teaching | 4:3 | 1200 × 900 | Instructor teaching in an authentic adult education environment, natural light. |
| `gallery-3.webp` | Computer lab | 4:3 | 1200 × 900 | Computer lab in an authentic adult education environment, natural light. |
| `gallery-4.webp` | Small group learning | 4:3 | 1200 × 900 | Small group learning in an authentic adult education environment, natural light. |
| `gallery-5.webp` | Training seminar | 4:3 | 1200 × 900 | Training seminar in an authentic adult education environment, natural light. |
| `gallery-6.webp` | Library study | 4:3 | 1200 × 900 | Library study in an authentic adult education environment, natural light. |
| `gallery-7.webp` | Professional development | 4:3 | 1200 × 900 | Professional development in an authentic adult education environment, natural light. |
| `gallery-8.webp` | Collaborative activity | 4:3 | 1200 × 900 | Collaborative activity in an authentic adult education environment, natural light. |
| `gallery-9.webp` | Classroom presentation | 4:3 | 1200 × 900 | Classroom presentation in an authentic adult education environment, natural light. |
| `faq-support.webp` | If have Questions you can clarify here | 1:1 | 1200 × 1200 | Friendly professional learning support advisor at a desk. |

Place files under `assets/images/`. Update matching `img[data-image]` elements' `src` to the specified file and add `data-ready="true"` to hide the placeholder label. Hero and organic frames are CSS-based; keep faces away from crop edges. Category/service icons and footer books are original inline SVG or SVG assets; they do not require AI generation. No stock demo images included.

## Category illustration batch

Eight transparent 384 × 384 WebP illustrations prepared for local extraction into `assets/images/`. Existing Featured Categories on Home, Home 2 and the section preview load the first four automatically; the SVG remains as a fallback if the file is missing. The other four are reserved for future cards. The preceding ten hero/course/testimonial assets were confirmed present at the time of this update.

- `category-science.webp` — Science & Research
- `category-web-development.webp` — Web Development
- `category-ui-ux.webp` — UX/UI design
- `category-music.webp` — Music Composer
- `category-language.webp` — Language Learning (reserved)
- `category-business.webp` — Business & Management (reserved)
- `category-art-design.webp` — Creative Art & Design (reserved)
- `category-professional-skills.webp` — Professional Skills (reserved)

## Batch 04 — Profile portraits

Six square WebP portraits (512 × 512) prepared for the existing instructor, course and testimonial image slots. Extract `Learen-Profile-Portraits.zip` into the repository root. The shared image loader reuses matching assets with the existing fallback behavior. These are fictional AI-generated portraits; demo names are retained only as existing filename keys and placeholder content. Replace demo names, testimonials and photos with approved real organizational content before publication.

- `assets/images/portrait-linda-bacote.webp`
- `assets/images/portrait-jane-cooper.webp`
- `assets/images/portrait-martin-scorsese.webp`
- `assets/images/portrait-jessica-hische.webp`
- `assets/images/portrait-devon-lane.webp`
- `assets/images/portrait-degrass-tyson.webp`

## Batch 05 — Blog and latest news images

Three optimized 4:3 WebP images (696 × 522) prepared for existing news cards. Extract `Learen-News-Images.zip` into the project root; the shared image loader displays the matching assets in all existing news cards. The original fallback remains available. These are illustrative AI-generated scenes, not photographs of actual organizational events.

- `assets/images/news-coding.webp`
- `assets/images/news-workshop.webp`
- `assets/images/news-data-science.webp`

## Batch 06 — Learning support and section decorations

Extract `Learen-Support-Decor-Assets.zip` into the project root. The 410 × 410 support photo is reused in FAQ and Contact. Eight transparent 320 × 320 WebP illustrations load in matching hero, featured categories, testimonial and booking sections. Original dotted artwork remains if assets are unavailable; decorative images are hidden on small screens. The homepage booking layout is unchanged. The support image depicts a fictional advisor, not a CDIP employee.

- `assets/images/faq-support.webp`
- `assets/images/doodle-book.webp`
- `assets/images/doodle-pencil.webp`
- `assets/images/doodle-graduation-cap.webp`
- `assets/images/doodle-paper-plane.webp`
- `assets/images/doodle-lightbulb.webp`
- `assets/images/doodle-book-stack.webp`
- `assets/images/doodle-dots.webp`
- `assets/images/doodle-waves.webp`

## Batch 07 — Footer and remaining decorative artwork

Extract `Learen-Footer-Decor-Assets.zip` into the project root. Three transparent 480 × 480 WebP footer illustrations appear only at 1400px and above, constrained to the outer gutters. Two 320 × 320 banner accents appear at 1200px and above. The existing footer SVG remains if the replacement stack fails to load. All artwork is decorative and excluded from the accessibility tree.

- `assets/images/footer-graduate.webp` — Footer left, above book stack
- `assets/images/footer-book-stack.webp` — Footer left, replaces existing SVG after successful load
- `assets/images/footer-academic.webp` — Footer right
- `assets/images/doodle-flight-path.webp` — Page banner left
- `assets/images/doodle-sparkles.webp` — Page banner right

## Batch 08 — Alternative hero, About and Services photographs

Extract `Learen-About-Services-Images.zip` into the project root. Six WebP photographs are mapped to existing image slots and load through the shared image loader, preserving the original fallback and layout. The alternative hero is 504 × 420; the five other images are 500 × 500. These are contact-sheet crops for the prototype, not full-resolution originals or documentary photographs of actual CDIP activities.

- `assets/images/hero-alternate.webp`
- `assets/images/why-learning.webp`
- `assets/images/about-teacher.webp`
- `assets/images/services-learning.webp`
- `assets/images/services-beginner.webp`
- `assets/images/services-pleasure.webp`

## Batch 09 — Gallery photographs

Extract `Learen-Gallery-Images.zip` into the project root. Nine 456 × 342 (4:3) WebP files correspond to the existing Gallery page and gallery image slots. The shared image loader preserves placeholders if files are missing, and the existing lightbox displays the loaded image. These are AI-generated prototype illustrations, not photographs of real CDIP events. Individual higher-resolution images are recommended for large lightbox previews.

- `assets/images/gallery-1.webp`
- `assets/images/gallery-2.webp`
- `assets/images/gallery-3.webp`
- `assets/images/gallery-4.webp`
- `assets/images/gallery-5.webp`
- `assets/images/gallery-6.webp`
- `assets/images/gallery-7.webp`
- `assets/images/gallery-8.webp`
- `assets/images/gallery-9.webp`
