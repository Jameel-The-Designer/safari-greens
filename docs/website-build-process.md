# Safari Greens — Website Build Process Map

> Purpose: this document reconstructs, from the repository's actual history (commits, code, config), how the Safari Greens website was built. It's written to be fed into a diagramming tool (e.g. Claude Design) to generate a visual process map. Every claim below is traceable to a specific commit or file — nothing is invented.

---

## 1. The Big Picture

The entire site was built **solo, in a single calendar day (2026-03-05), across two short work sessions, entirely through Claude Code.** Every one of the 6 commits in the repo's history is authored by "Jameel The Designer" and co-authored by Claude (Sonnet 4.6). There were no pull requests, no issues, no code review, and no collaborators before this documentation task — it's a direct-to-`main` builder workflow: prompt Claude, get a working feature, commit, move to the next thing.

- **Repo:** `Jameel-The-Designer/safari-greens`
- **Total commits before this task:** 6
- **Total elapsed time:** ~7.75 hours, split into two bursts
- **Session 1 (late night):** 00:31 → 01:11 (40 min) — the actual build
- **Session 2 (next morning):** 08:10 → 08:17 (7 min) — quick follow-up fixes
- **Collaboration model:** one person + Claude Code, no branches/PRs until now

---

## 2. Timeline of Commits (the literal process, in order)

| # | Time | Commit | What happened | Why (inferred from content) |
|---|------|--------|----------------|------------------------------|
| 1 | 00:31 | `Initial build: Safari Greens conversion-optimised website` | Entire site scaffolded and built in one commit: Next.js 15 (App Router) + Tailwind CSS, 13 page components, a floating AI chat widget with a hardcoded FAQ knowledge base, and a booking/enquiry form. 8,053 lines added across 24 files. | The founding request was clearly "build me a conversion-optimized marketing site for a luxury safari/golf tour business" — done as one large scaffold rather than incremental section-by-section commits. |
| 2 | 00:44 | `Add Vercel config` | Added `vercel.json` declaring the Next.js framework, build command, and `npm install --legacy-peer-deps`. | Needed before deployment could work; the `--legacy-peer-deps` flag signals a peer-dependency conflict (likely `framer-motion` vs React 18) discovered at this step. |
| 3 | 00:48 | `Add GitHub Actions deploy workflow` | Added `.github/workflows/deploy.yml`: installs deps, builds, deploys to Vercel — production deploy on push to `main`, preview deploy on pull requests. | Automating deploy immediately after getting Vercel config working — building the full CI/CD pipeline before touching content polish. |
| 4 | 01:11 | `Replace all Unsplash images with owner's local photos` | Swapped 16 placeholder Unsplash stock photos for the actual owner's real photography across Hero, Experiences, Packages, Gallery, Founder, and CTA sections. Removed the external Unsplash CDN dependency entirely. | The site was clearly first built with stock placeholders to get structure/layout right fast, then personalized once the real photo assets were on hand — a "structure first, real content second" build order. |
| 5 | 08:10 | `Upgrade Next.js to 15.3.x to patch CVE-2025-66478` | Version bump of Next.js, next morning. | Reactive security maintenance — a CVE was published/noticed and patched same-day, not left to accumulate. |
| 6 | 08:17 | `Set rounded corners to 20px across all buttons, images, cards and form fields` | A systematic, site-wide visual design pass standardizing corner radius across every button, image, card, and form field. | A deliberate late design-system decision — tightening visual consistency after seeing the real photos in place (step 4) made inconsistent corners more visible. |

---

## 3. Process Phases (grouped narrative)

Group the 6 commits into 5 phases — this is the natural "swimlane" structure for a process diagram:

1. **Scaffold & Build** (commit 1) — Full site generated in one pass: framework, all sections, chat widget, form.
2. **Ship It (Infra)** (commits 2–3) — Deployment target configured, then CI/CD automated. Infra was set up *immediately* after the build, before any content polish.
3. **Make It Real (Content)** (commit 4) — Placeholder stock photography replaced with the owner's actual photos — the moment the site stopped being a generic template and became *this* business's site.
4. **Keep It Safe (Maintenance)** (commit 5) — Proactive/reactive security patch (CVE fix), done independently the next morning.
5. **Polish (Design System)** (commit 6) — A cohesive, site-wide visual refinement pass (border-radius standardization) as a final finishing touch.

Read as a flow: **Build → Deploy pipeline → Real content → Security patch → Visual polish.**

---

## 4. Tech Stack (what Claude Code chose to build with)

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 15 (App Router), later 15.3.x | React 18.3.1 |
| Styling | Tailwind CSS 3.4 + PostCSS/Autoprefixer | Custom theme: safari/earth color palette (`earth`, `earth-light`, `ivory`, `ivory-dark`, `forest`, `forest-dark`, `charcoal`, `near-black`) |
| Typography | Google Fonts: **Cormorant Garamond** (serif, headings) + **DM Sans** (sans, body) | Loaded via `@import` in `globals.css`, preconnected in `layout.js` |
| Animation | Framer Motion + custom Tailwind keyframes (`marquee`, `fade-up`) | |
| Icons | `lucide-react` | |
| Utilities | `clsx` | |
| Hosting | Vercel | Framework auto-detected, `.next` output |
| CI/CD | GitHub Actions (`deploy.yml`) | Node 22, prod deploy on `main`, preview deploy on PRs |
| Backend | **None** | No database, no API routes, no auth — fully static/client-rendered marketing site |

**Notable gap (visible in the code, worth flagging):** the booking form (`BookingSection.jsx`) simulates submission with a `setTimeout` — it does not actually send data anywhere yet. The chat widget (`ChatWidget.jsx`) is a rule-based keyword-matching FAQ bot against a hardcoded knowledge base, not a live LLM call. Both are convincing front-end prototypes of features that would need real backend wiring (form service/CRM, real chat API) before the site is fully production-complete.

---

## 5. Site Structure (page composition, top to bottom)

From `app/page.js`, the page renders in this exact order:

```
NavBar
└─ HeroSection
└─ MarqueeBanner
└─ SocialProofBar
└─ ExperiencesSection
└─ PackagesSection
└─ TestimonialsSection
└─ FounderSection
└─ GallerySection
└─ GroupsSection
└─ CtaBanner
└─ BookingSection (id="book")
Footer
ChatWidget (floating, global, all pages)
```

This is a classic long-scroll conversion funnel: **hook (hero) → proof of momentum (marquee/social proof) → what you get (experiences/packages) → trust (testimonials/founder story) → desire (gallery) → flexibility (groups) → urgency-free push (CTA) → conversion (booking form)** — with the chat widget floating over the entire funnel as an always-available answer engine.

---

## 6. Content & Positioning Strategy (encoded directly in the copy/code)

- **Brand:** Safari Greens — "Personally Hosted Journeys to Africa." Luxury safari + golf + sightseeing tours through **South Africa and Zimbabwe**.
- **Founder-led positioning:** the founder personally hosts every trip — born in Zimbabwe, based in Massachusetts for 35+ years. This "founder as guide, not a faceless tour operator" story is the emotional core of the `FounderSection` and is echoed in the chat bot's answers.
- **Three package tiers** (from `PackagesSection.jsx`):
  - **The Signature Journey** — $18,500/person, 10–14 days, flagship/"Most Popular" (Kruger safari + Leopard Creek golf + Victoria Falls + Cape Winelands)
  - **The Safari Immersion** — $12,500/person, 7–10 days, "Best Value" (Kruger + Hwange + Victoria Falls)
  - **The Golf Pilgrimage** — $15,000/person, 8–12 days, "For Golfers" (Leopard Creek + Gary Player CC + safari mornings + Cape extension)
- **Conversion tactics used:** sticky nav CTA, trust badges/social proof bar, transparent pricing, testimonials, "no obligation" / "24-hour response" promises, group-of-12+-travels-free incentive, multiple contact paths (form, email, phone, live chat).
- **Chat bot knowledge base:** 13 hardcoded topics — pricing, the Signature Journey, safari/Big Five, golf courses, Victoria Falls, Cape Town, what's included, group/private bookings, solo/couples, best time to visit, the personally-hosted model, how to book, and greetings — with a graceful fallback to human contact (email/phone) for anything else.

---

## 7. Suggested Diagram(s) for Claude Design

This content naturally splits into **two distinct diagrams** — recommend generating both rather than forcing one:

### Diagram A — Build Process Timeline (horizontal flow / Gantt-style)
Nodes, left to right, grouped into two time-boxed swimlanes ("Session 1: Late Night Build" and "Session 2: Next-Morning Fixes"):

1. `Initial Build` (00:31) — scaffold + all sections + chat widget + form
2. `Add Vercel Config` (00:44)
3. `Add GitHub Actions CI/CD` (00:48)
4. `Replace Stock Photos with Real Photos` (01:11)
   — *gap of ~7 hours* —
5. `Patch CVE-2025-66478 (Next.js upgrade)` (08:10)
6. `Standardize 20px Border Radius (design polish)` (08:17)

Annotate the swimlane split with the ~7-hour overnight gap. Optionally color-code by phase: Build (1) / Infra (2–3) / Content (4) / Security (5) / Design (6).

### Diagram B — Site Architecture / Sitemap (vertical flow)
A single-page vertical stack matching Section 5 above, with the `ChatWidget` drawn as a floating node overlapping the whole stack (since it's globally rendered, not part of the scroll order). Optionally annotate each section with its conversion-funnel role (hook / proof / offer / trust / desire / flexibility / urgency / conversion).

---

## 8. What This Process Reveals (for context, not for the diagram)

- This was an **AI-paired, solo, same-day build** — not a multi-week team project. Structure, deployment pipeline, and content personalization all happened within one 40-minute session; only minor fixes trailed into the next morning.
- The build order (scaffold with placeholders → wire up deploy → swap in real content → patch security → polish design) is a sensible, repeatable pattern worth reusing on future client sites.
- Two features are **front-end complete but not backend-wired**: the enquiry form and the chat widget. Flagging this because a diagram/summary of "how the site was built" should distinguish *what looks done* from *what is fully functional* — worth deciding whether to wire these up (form → email/CRM service, chat → real LLM or at least a persistted lead capture) before this goes live to real customers.
