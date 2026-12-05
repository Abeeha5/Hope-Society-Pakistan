# Hope Society Pakistan — website

Static website built with [Astro](https://astro.build) from the Claude Design mockups.
No database and no server: every page is pre-built to plain HTML, so hosting is free.

Events, blog posts, the photo gallery and leadership photos can all be managed from a
point-and-click admin page at **/admin** — see [Content Manager (CMS)](#content-manager-cms-for-non-technical-editors) below. Code changes below
are only needed for things the admin page doesn't cover.

## Run it on your computer

Needs Node.js 18.20+ (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # builds the final site into dist/
npm run preview    # serves dist/ to check the build
```

## Where things live

| What you want to change | File |
|---|---|
| Phone, email, socials, payment accounts, forms URL | `src/data/site.ts` |
| Departments, clubs, chapters, FAQ, milestones | `src/data/content.ts` |
| Photo gallery wall + featured film (or use **/admin**) | `src/data/gallery.json` |
| Chairman/President/Former President photo + bio (or use **/admin**) | `src/data/leadership.json` |
| Menu links | `src/data/nav.ts` |
| Events (one file per event) | `src/content/events/*.md` |
| Blog posts (one file per article) | `src/content/blog/*.md` |
| Library books (one file per book) | `src/content/library/*.json` |
| Photos | `public/images/` (reference them as `/images/name.jpg`) |
| Colours and fonts | top of `src/styles/global.css` |
| Page layouts | `src/pages/*.astro` |

Anything without a photo shows a branded placeholder box with a label, so it's easy to see what still needs a picture.

### Add an event
Copy any file in `src/content/events/`, rename it (the file name becomes the URL, e.g. `/events/hope-day-2027`) and edit the top section. Events move from **Upcoming** to **Past** automatically the day after their date. `guests`, `agenda`, `gallery` and `registration: true` are optional; see `iqbal-festival-2026.md` for a full example.

### Add a blog post
Create `src/content/blog/my-post.md`:

```md
---
title: "Post title"
date: 2026-11-01
category: "Essay"        # Essay | Poetry | Event report | Newsletter
author: "Name"
authorRole: "Poetry Club, Lahore"   # optional
excerpt: "One-line summary"         # optional
cover: "/images/cover.jpg"          # optional
featured: true                      # optional, shows at the top of /blog
---

Write the article here in Markdown. ## for headings, > for a pull quote.
```

### Add a book to the library
Create `src/content/library/book-name.json`:

```json
{
  "title": "Bang-e-Dra",
  "author": "Allama Muhammad Iqbal",
  "genre": "Poetry",
  "language": "Urdu",
  "year": 1924,
  "pages": 300,
  "description": "Iqbal's first Urdu collection.",
  "file": "bang-e-dra.pdf"
}
```

Genres and languages in the filters are built automatically from the books. `cover` is optional: without it a styled cover is generated. `file` is either a file name (looked up under `libraryBaseUrl` in `src/data/site.ts`) or a full URL.

Only add books that are in the public domain, published by HOPE, or shared with the rights holder's permission.

## Content Manager (CMS) for non-technical editors

Anyone who needs to add an event, upload/swap/remove photos, or write a blog post
does **not** need to touch code, GitHub, or this README. They log in at:

```
https://hopesocietypakistan.com/admin
```

This opens [Decap CMS](https://decapcms.org), a point-and-click admin screen with:

- **Events** — add/edit/delete events, mark registrations open, upload a banner
  photo, add guests/agenda/an event photo gallery. Upcoming vs. past is still
  worked out automatically from the date — editors never set a status by hand.
- **Blog & News** — add/edit/delete posts.
- **Photo Gallery** — add/remove tiles on `/gallery`, swap the featured film.
- **Leadership Photos** — swap the Chairman/President/Former President photo and bio.

Every save commits straight to this GitHub repo and Cloudflare Pages rebuilds the
live site automatically within about a minute — same as any other push to `main`.
Uploaded photos land in `public/images/uploads/`.

### One-time setup (do this before giving anyone the /admin link)

The admin page needs a small "sign in with GitHub" helper, since GitHub is where
the content actually lives. This only needs to be set up once:

1. **Create a GitHub OAuth App** — GitHub → Settings → Developer settings → OAuth
   Apps → New OAuth App.
   - Homepage URL: `https://hopesocietypakistan.com`
   - Authorization callback URL: `https://hope-society-cms-auth.<your-subdomain>.workers.dev/callback`
     (you'll get the exact subdomain after step 2 — come back and fix this up if needed)
   - Save, then generate a **Client secret**. Keep the Client ID and secret handy.
2. **Deploy the auth helper worker** (lives in `cms-auth/`, separate from the main site):
   ```bash
   cd cms-auth
   npx wrangler secret put GITHUB_CLIENT_ID
   npx wrangler secret put GITHUB_CLIENT_SECRET
   npx wrangler deploy
   ```
   This prints the worker's URL, e.g. `https://hope-society-cms-auth.yourname.workers.dev`.
3. **Point the admin page at it** — in `public/admin/config.yml`, set `base_url` to
   that worker URL, commit, and push.
4. **Give editors access to the repo** — GitHub → this repo → Settings →
   Collaborators → Add people. They sign into `/admin` with that GitHub account;
   they'll never need to open GitHub itself day-to-day.

## Forms (membership, contact, events, partnership, newsletter)

All forms send to one Google Apps Script that writes each submission into a Google Sheet (one tab per form) and emails a notification. It's free and the team can read the sheet without logging into anything new.

1. Follow the setup steps at the top of `forms/google-apps-script.gs`.
2. Copy the Web app URL it gives you.
3. Set it as `PUBLIC_FORMS_ENDPOINT` in Cloudflare Pages (Settings → Environment variables) and redeploy.

Until that's done, forms show a message asking people to email instead, so nothing is silently lost.

## Deploy (free) on Cloudflare Pages

1. Put this folder in a GitHub repository.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Framework preset **Astro**, build command `npm run build`, output directory `dist`.
4. Add `PUBLIC_FORMS_ENDPOINT` under environment variables.
5. Custom domains → add `hopesocietypakistan.com` (and `www`).

Every push to GitHub now rebuilds and publishes the site in about a minute. Free plan limits: 500 builds/month, 20,000 files, 25 MB per file.

## Library PDFs on Cloudflare R2 (when the library grows)

Pages can't host files over 25 MB, and big PDFs bloat the repo. When the library outgrows a handful of small PDFs:

1. Cloudflare dashboard → R2 → Create bucket (e.g. `hope-library`). 10 GB is free, and downloads (egress) are always free.
2. Bucket → Settings → Public access → Connect a custom domain, e.g. `library.hopesocietypakistan.com`.
3. Upload PDFs to the bucket (drag and drop in the dashboard).
4. Set `PUBLIC_LIBRARY_BASE_URL=https://library.hopesocietypakistan.com/` in Pages and redeploy.
5. Move the PDFs out of `public/library/`. The JSON entries stay the same.

## Before launch checklist

- [ ] Real payment details in `src/data/site.ts` (currently placeholders)
- [ ] Real social media URLs and Google Maps link in `src/data/site.ts`
- [ ] Team names and photos, advisor names (`src/data/content.ts`)
- [ ] Testimonials: real quotes from members who agreed to be quoted
- [ ] Iqbal Festival guests, venue and time confirmed
- [ ] Sample blog posts replaced or deleted (they say "Sample entry")
- [ ] Chapter list and embassy counts checked
- [ ] Forms connected and tested end-to-end
- [ ] Privacy and Terms reviewed
- [ ] Partner logos on the Impact page
