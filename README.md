# COREX – BVM Tech Fest website

The website for COREX, the tech fest of BVM Holy Cross College: **https://www.bvmtechfest.com**

It shows the fest's events and sends people to MakeMyPass to register. All text, events, images, prices and contacts are edited in **Sanity Studio**, so you do not need to touch code to run a fest.

---

## Part 1: Editing the website (no coding needed)

### Open the editor

1. Go to **https://www.bvmtechfest.com/studio**
2. Sign in with the account the tech team was invited with (Google or email).
3. If you see "You don't have access", ask the current admin to invite you (see [Giving someone access](#giving-someone-access)).

### How the editor is organised

| In the left menu | What it is |
| --- | --- |
| **Website settings (which fest is live)** | One switch: the fest the public sees on the website. |
| **Fests** | One entry per year (COREX 2026, COREX 2027, …). Each fest keeps its own events and details. |
| → **Fest details** | Homepage text, dates, countdown, music night, footer contacts, FAQ, Instagram, link preview image. |
| → **Events (drag to reorder)** | The events of that fest. The order here is the order on the website. |

### Publishing

- Edits are saved as a **draft** automatically. The public does not see drafts.
- Click **Publish** (bottom right) to make the change live. The website updates within a few seconds. Refresh the page to see it.
- Made a mistake? Use **⋯ → Discard changes** before publishing, or open **History** (clock icon) to restore an older version.

### Common tasks

**Add an event**
Fests → *your fest* → Events → **Add event**. Fill the fields (the red ones are required), then **Publish**.
The **URL name** becomes the page address (`/events/valorant`). Click **Generate** next to it.

**Reorder events**
Drag events up or down in the Events list. The website shows them in this order.

**Hide an event without deleting it**
Open the event → turn on **Hide this event from the website** → Publish.

**Change prices, prizes, dates, venue, coordinators**
Open the event. The tabs at the top (Main, Date/time/venue, Fee & registration, Coordinators) group the fields. Coordinators can be dragged to reorder.

**Walk-in events (no registration)**
Turn off **Needs registration on MakeMyPass**. Events with the category **Experience Zone** are also shown in the Experience Zone section of the homepage.

**Edit homepage text, music night, footer contacts, FAQ**
Fests → *your fest* → **Fest details**.

### Starting next year's fest (keep last year safe)

Every fest is saved separately, so last year's fest stays exactly as it was.

1. Open **Fests → COREX 2026 → Fest details**.
2. Click the arrow next to **Publish** → **Copy as new fest (with all events)** → confirm.
3. A new fest called "COREX 2026 (copy)" opens. Rename it (for example **COREX 2027**), click **Generate** on the URL name, update the details, and **Publish**.
4. Edit, add or delete its events. Nothing changes on the public website yet.
5. **Preview it**: open `https://www.bvmtechfest.com/fest/<url-name>` (for example `/fest/corex-2027`). A yellow "Preview" badge shows it is not live. Google does not index preview pages.
6. When it is ready: **Website settings** → **Fest shown on the website** → pick the new fest → **Publish**. The website switches within seconds.

To go back to an older fest, pick it again in Website settings. Old fests stay viewable at `/fest/<url-name>`.

### Giving someone access

An admin opens **https://www.sanity.io/manage** → project **Tech Fest** → **Members** → **Invite**. Give content editors the **Editor** role. Only give **Administrator** to the person handing over next year.

---

## Part 2: For developers

### Stack

- **Next.js 16** (App Router) on **Vercel**
- **Sanity** (project `2pcmos5i`, dataset `production`, public read) for all content
- Studio embedded in the site at `/studio` (`sanity.config.ts`, `src/app/studio`)
- Tailwind CSS 4, TypeScript

### How updates reach the website (ISR)

Pages are static and cached. Every Sanity query uses the cache tag `sanity` (`src/sanity/lib/client.ts`).
When content is published, a **Sanity webhook** calls `POST /api/revalidate`. The route verifies the webhook signature and expires the `sanity` tag, so the next visit gets fresh content. No redeploy is needed. As a fallback, cached data also refreshes every 10 minutes.

### Where things are

| Path | What |
| --- | --- |
| `src/sanity/schemaTypes/` | Content model: `fest`, `event`, `siteSettings` |
| `src/sanity/structure.ts` | Studio left menu |
| `src/sanity/actions/copyFest.tsx` | "Copy as new fest" button |
| `src/sanity/lib/queries.ts` | GROQ queries |
| `src/lib/fest.ts`, `src/lib/format.ts` | Data fetching, types and helpers |
| `src/app/page.tsx`, `src/app/events/[slug]` | Live fest |
| `src/app/fest/[fest]/…` | Preview / archive of any fest (noindex) |
| `src/app/organizers/event-summary` | Day-wise summary for organisers |
| `src/app/api/revalidate/route.ts` | Webhook target |

### Local development

```bash
npm install
cp .env.example .env.local   # fill SANITY_REVALIDATE_SECRET only if you test the webhook
npm run dev                  # site: http://localhost:3000, Studio: http://localhost:3000/studio
```

### Environment variables (Vercel)

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `2pcmos5i` (also the default in code) |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` (also the default in code) |
| `SANITY_REVALIDATE_SECRET` | Same secret as the Sanity webhook |

### Sanity setup (already done, kept here for reference)

- **CORS origins** (sanity.io/manage → API): `https://www.bvmtechfest.com`, `https://bvmtechfest.com`, `http://localhost:3000`, all with credentials. Add a new origin if the domain changes, or Studio sign-in fails.
- **Webhook** (sanity.io/manage → API → Webhooks): URL `https://www.bvmtechfest.com/api/revalidate`, dataset `production`, trigger on create/update/delete, filter `_type in ["fest", "event", "siteSettings"]`, HTTP POST, secret = `SANITY_REVALIDATE_SECRET`.

### Changing the content model

Edit the files in `src/sanity/schemaTypes/`, then push. The Studio is part of the website, so the change is live after Vercel deploys. When you rename or remove a field, existing content keeps the old field until you migrate it.
