# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Multiple audiences served equally, not one primary:
- **Prospective and current student members** (college/university students, "Hopians") exploring departments/clubs, joining via the January/July membership drives, and finding their nearest chapter or campus embassy.
- **Chapter and embassy organizers** who need event, cabinet, and chapter-structure information to run local operations.
- **Donors and partners** (individuals, institutions, press/media) assessing HOPE's legitimacy, impact, and flagship projects before giving, partnering, or covering the organization.
- **Volunteers and interns** progressing along the Change Maker → Peace Maker → Shaheen path.

## Product Purpose

Hope Society Pakistan (HOPE) is a youth-led federation, founded 2021 in Lahore, organized into chapters and campus embassies across Pakistan. The website is its public face and lightweight operations layer: it explains HOPE's ideology and structure, surfaces events/news/chapters/leadership, carries membership/volunteer/partner/donation forms, and gives non-technical staff a CMS to keep events, blog posts, the photo gallery, and leadership photos current without touching code. Success is measured by: members and partners understanding what HOPE is and why it's different, prospective members and volunteers converting into applicants, donors/partners finding enough proof of legitimacy to act, and staff being able to publish updates (events, posts, photos) without developer involvement.

## Positioning

HOPE is not just a youth organization with chapters — it is a shared ideology (the manifesto: Awareness, Character, Justice as the three pillars; Harmony, Opportunity, Patriotism, Empowerment as the HOPE values) paired with an actual federated structure that enacts it: provincial chapters, campus embassies, a six-department organization (Creative Arts & Literature, Media Cell, Technical Experts, Administration & Operations, Peace League, Volunteers/Fellowships/Internships), and a defined leadership/volunteer pathway (Change Maker → Peace Maker → Shaheen) feeding an Alumni Forum. A competitor could copy the look of the site but not this combination of a written philosophy with a working institutional pipeline that turns students into leaders.

## Operating Context

- Static site built with Astro, deployed on Cloudflare Pages (free tier: 500 builds/month, 20,000 files, 25 MB/file limit). No database, no server; every page is pre-built HTML.
- Non-technical staff manage Events, Blog & News, Photo Gallery, and Leadership Photos through Decap CMS at `/admin`, authenticated via a small Cloudflare Worker OAuth helper (`cms-auth/`). CMS saves commit straight to the GitHub repo and trigger a rebuild.
- All forms (membership, contact, event registration, partnership, newsletter) post to one Google Apps Script endpoint that writes to a Google Sheet (one tab per form) and emails a notification — no form backend of its own. Until `PUBLIC_FORMS_ENDPOINT` is configured, forms show a fallback message asking people to email instead.
- Content types editors/developers work with: events (`src/content/events/*.md`, auto-move Upcoming → Past off the date), blog posts (`src/content/blog/*.md`), library books (`src/content/library/*.json`, public-domain/HOPE-authored/rights-cleared only), the photo gallery wall + featured film (`src/data/gallery.json`), and leadership bios/photos (`src/data/leadership.json`).
- Large library PDFs (>25 MB or at scale) move to a Cloudflare R2 bucket rather than living in the repo.

## Capabilities and Constraints

- Static HTML only — no runtime database, no user accounts/login on the public site (the only auth is staff CMS access via GitHub OAuth).
- Content editing for day-to-day items (events, posts, gallery, leadership photos) happens via `/admin`; structural/data changes (departments, clubs, chapters list, FAQ, milestones, contact/payment/social details, nav) are edited directly in `src/data/site.ts` and `src/data/content.ts`.
- Terminology: "Hopian" = registered member; "embassy" = HOPE's unit inside a single institution; "chapter" = provincial/city-level organizing body; "cabinet" = a chapter's or the federal leadership team.
- Explicitly undecided / outstanding per the project's own launch checklist: real payment account details, confirmed social media URLs and Google Maps link, team/advisor names and photos, real member testimonials, confirmed Iqbal Festival logistics, sample blog posts needing replacement, and chapter/embassy counts needing verification.

## Brand Commitments

- Name: "Hope Society Pakistan," short form "HOPE"; members are "Hopians."
- Founded 2021, Lahore; federal HQ now in Islamabad.
- Voice draws directly from the manifesto and the chairman's own words (preamble quote used verbatim on About). Content should stay consistent with manifesto language (the three pillars, the HOPE acronym, the flagship-project names) rather than inventing new framing for the same ideas.
- Flag/emoji icon sets credited to flagicons.lipis.dev (MIT) and Twitter Twemoji (CC-BY 4.0) — keep attribution when reusing those icon families.

## Evidence on Hand

- Full manifesto/constitution and 2026 brochure as downloadable PDFs (`/library/hope-manifesto-constitution.pdf`, `/library/hope-brochure-2026.pdf`).
- Real milestone history 2021–2026 (`src/data/content.ts`), a defined chapter list with city/province/embassy counts and coordinates, and real published blog posts and event records.
- Chairman, president, and former-president bios/photos managed live via `src/data/leadership.json` (editable through the CMS).
- **Not yet real:** cabinet member names/photos (placeholder "Member name" entries), advisor names/photos (placeholder entries), member testimonials, and the items on the README's "Before launch checklist." Future work must not fabricate these — use clearly marked placeholders until the organization supplies them.

## Product Principles

1. The ideology and the structure are presented together, not as separate "About" vs. "Programs" silos — every section should make clear that HOPE's philosophy drives its concrete chapter/department/leadership-pathway design.
2. Serve all four audiences (members, organizers, donors/partners, volunteers) as first-class, not as an afterthought bolted onto a membership-recruitment site — legitimacy/proof content for donors and partners matters as much as recruitment content for students.
3. Staff independence: anything an editor would plausibly need to update often (events, posts, gallery, leadership photos) must stay CMS-editable; anything structural stays in code.
4. Never present placeholder or unconfirmed data (names, testimonials, payment details, social links) as if it were real; keep it visibly marked until the organization supplies the real version.
5. Keep the site honest about its federated, youth-run nature — scale claims (members, chapters, volunteers) should trace back to real figures in `src/data/site.ts` / `content.ts`, not invented ones.
