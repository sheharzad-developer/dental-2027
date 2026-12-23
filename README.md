<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/logo-ivory.webp" />
  <img src="public/images/logo-navy.webp" alt="Dental Syndicate logo" width="84" />
</picture>

<h1>Dental Syndicate</h1>

<p><strong>The website for a specialist dental clinic in DHA Phase 8, Lahore.</strong><br />
Prerendered for speed, built to be accessible, with a Claude-powered assistant that answers patients in English, Urdu or Roman Urdu.</p>

<p><a href="https://dental-syndicate.vercel.app"><strong>Visit the live site →</strong></a></p>

![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Framer Motion 14](https://img.shields.io/badge/Framer_Motion-14-0055ff?logo=framer&logoColor=white)
![Claude Opus 5.5](https://img.shields.io/badge/Claude-Opus_5.5-d97757?logo=anthropic&logoColor=white)
![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?logo=vercel&logoColor=white)

</div>

<br />

![The Dental Syndicate home page, with the live opening status under the buttons](docs/screenshots/home.webp)

| **11** | **28 kB** | **81** | **0** |
| :-: | :-: | :-: | :-: |
| pages prerendered to static HTML | of the site's own JavaScript, gzipped | responsive WebP images, generated from 24 photos | console errors or hydration warnings in the production build |

## Features

### For patients

- **Ask the assistant.** A chat widget powered by Claude Opus 5.5 answers questions about treatments, doctors, hours and location, in the visitor's own language. Replies stream in as they're written. It's instructed to answer only from the clinic's content and never to diagnose, and it points urgent cases to the clinic's phone or a hospital.
- **Book in a tap.** WhatsApp opens with the booking message already written, naming the treatment when the patient books from a service. Patients can also call straight from the page.
- **See if the clinic is open.** A live status ("Open now · until 9 PM", "Closed · opens Monday at 5 PM") is worked out in Lahore time, wherever the visitor is, and updates every minute.
- **Meet the doctors.** Each specialist has a profile with their qualifications, specialities, education and experience.
- **Look inside.** A filterable gallery with a full-screen viewer that works with the keyboard.
- **Understand the treatments.** Each service has its own animated illustration: a tooth being scanned, a shade guide fanning out to the brightest shade, crooked teeth moving into line, and an implant crown settling into place.

### Under the hood

- **Prerendered React.** At build time every route is rendered to static HTML, so content arrives with the first response and search engines see the real page. The browser then hydrates it into the full app, with no mismatches.
- **One source of truth.** Services, doctors, hours, FAQs, reviews and SEO text all live in [`src/data/site.ts`](src/data/site.ts). The pages, the sitemap, the doctors' structured data and the assistant's knowledge are generated from it.
- **Responsive image pipeline.** `npm run images` uses sharp to turn the original photos into WebP files at up to four widths (480 to 1600 px), plus a size manifest. The `<Img>` component builds `srcset`, `sizes`, `width` and `height` from that manifest. Phones download the small files, and nothing jumps as images load. At full size the WebP files are about a third smaller than the original JPEGs.
- **Search-ready.** Every page has its own title, description, canonical URL and Open Graph tags. Structured data (JSON-LD) covers the clinic (`Dentist`), each doctor (`Person` with breadcrumbs) and the FAQs (`FAQPage`). The build also generates the sitemap.
- **Accessible.**
  - A skip link jumps to the main content.
  - Focus moves into and back out of the mobile menu and the chat.
  - The gallery viewer is a native `<dialog>`, with arrow-key navigation.
  - Gallery filters use `aria-pressed`, and the FAQ toggles use `aria-expanded`.
- **Motion with restraint.** Headlines rise in, sections reveal as you scroll, photos drift with parallax and the header condenses into a floating bar. For visitors who ask their device to reduce motion, all of it switches off, in Framer Motion and in CSS.
- **A careful assistant endpoint.** `/api/chat` does the following:
  - checks the request's origin
  - validates the conversation and caps it at 20 messages of up to 1,000 characters
  - limits each IP address to 20 requests every 10 minutes
  - caches the system prompt
  - stores no conversations
- **Lean bundles.** The site's own code is 28 kB gzipped. React and Framer Motion ship in their own files, which don't change when the content does, so returning visitors don't download them again.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/services.webp" alt="Cosmetic dentistry section with an animated shade-guide illustration" /></td>
    <td width="50%"><img src="docs/screenshots/team.webp" alt="Doctor cards showing each specialist's role, qualifications and experience" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Every service has its own animated illustration</sub></td>
    <td align="center"><sub>The specialist team</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/doctor.webp" alt="Doctor profile page for Dr. Ahmed Kamal Dogar" /></td>
    <td width="50%"><img src="docs/screenshots/assistant.webp" alt="The AI assistant open, with suggested questions" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Doctor profiles</sub></td>
    <td align="center"><sub>The AI assistant, clearly labelled as AI rather than a dentist</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/mobile-home.webp" alt="Home page on a phone" /></td>
    <td width="33%"><img src="docs/screenshots/mobile-service.webp" alt="Dental implants section on a phone" /></td>
    <td width="33%"><img src="docs/screenshots/mobile-book.webp" alt="Booking section on a phone, with the live opening status" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Home on a phone</sub></td>
    <td align="center"><sub>Dental implants</sub></td>
    <td align="center"><sub>Book on WhatsApp or call</sub></td>
  </tr>
</table>

## How it works

```mermaid
flowchart LR
    subgraph build ["npm run build"]
        content["src/data/site.ts<br/>all clinic content"] --> app["React app"]
        app --> bundles["Browser bundles<br/>(vite build)"]
        app --> pages["Static HTML for 11 routes,<br/>a 404 page and the sitemap<br/>(server render + prerender script)"]
    end
    subgraph vercel ["Vercel"]
        site["app<br/>static files"]
        chat["chat<br/>Node function"]
    end
    bundles --> site
    pages --> site
    visitor(("Visitor")) --> site
    visitor -- "POST /api/chat" --> chat
    chat -- "streaming request" --> claude["Claude API"]
    visitor -- "Book or call" --> whatsapp["WhatsApp or phone"]
```

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 19, TypeScript 5.9, React Router 7 |
| Styling | Tailwind CSS 4 with design tokens in `@theme`; Instrument Sans and Instrument Serif, self-hosted with Fontsource |
| Motion | Framer Motion 14 and CSS keyframes |
| Icons | Lucide React |
| Build | Vite 8 and a custom prerender script |
| AI | Anthropic TypeScript SDK; Claude Opus 5.5 with streaming and prompt caching |
| Images | sharp |
| Linting | oxlint |
| Hosting | Vercel: static site plus a Node function |
| Booking backend (switched off) | Flask, CallMeBot |

## Project structure

```text
.
├── api/chat.ts               Vercel function entry for the assistant
├── server/
│   ├── chat.ts               Streaming, validation and rate limiting
│   └── chatPrompt.ts         The assistant's rules and knowledge, built from site.ts
├── src/
│   ├── data/site.ts          All clinic content, opening schedule and SEO text
│   ├── components/           Layout, page sections, chat widget, illustrations, UI kit
│   ├── pages/                Routes
│   ├── lib/                  Opening-hours and booking logic
│   ├── entry-server.tsx      Server render used by the prerender step
│   └── main.tsx              Browser entry: hydrates the prerendered HTML
├── scripts/
│   ├── prerender.mjs         Writes the static HTML for every route, plus the sitemap
│   └── optimize-images.mjs   Generates the responsive WebP files and size manifest
├── public/                   Images, favicons and robots.txt
├── backend/                  Flask booking API (switched off for now)
├── docs/screenshots/         Images used in this README
└── archive/react-port-v1/    An earlier port, kept for reference and not part of the build
```

## Run it locally

You need Node.js 26.

```bash
git clone https://github.com/sheharzad-developer/dental-2027.git
cd dental-2027
npm install
cp .env.example .env   # add ANTHROPIC_API_KEY to try the assistant
npm run dev            # http://localhost:5173
```

The whole site works without an API key. Without one, the assistant asks visitors to call or WhatsApp the clinic instead.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload, and runs the chat function inside it |
| `npm run build` | Type-checks, builds, then prerenders every route into `dist/` |
| `npm run typecheck` | Runs the TypeScript checks only |
| `npm run lint` | Lints with oxlint |
| `npm run images` | Regenerates the WebP images and size manifest from the original photos |

To check a production build, serve `dist/` with a static server, such as `npx serve dist`. `vite preview` serves the home page for routes it doesn't recognise, which shows false hydration errors.

## Editing content

| To change | Edit |
| --- | --- |
| Text, services, doctors, FAQs, reviews | `src/data/site.ts` |
| Opening hours | `clinic.hours` (the text shown) and `schedule` (used by the live status) in `src/data/site.ts`, plus `openingHours` and `openingHoursSpecification` in `index.html` |
| Photos | Add the original as a `.jpeg` file in `public/static/images/images/`, run `npm run images`, then use it with `<Img name="…" />` |
| What the assistant may say | `server/chatPrompt.ts` (its facts come from `src/data/site.ts`) |
| Domain | `SITE_URL` in `src/data/site.ts`, and the URLs in `index.html` and `public/robots.txt` |

## Booking

Patients book on WhatsApp or by phone. The booking section links to both, and each service has a "Book on WhatsApp" link with the message already written.

An online booking form is built but switched off for now. Its code is kept in `src/components/BookingForm.tsx`, `src/lib/booking.ts` and the Flask backend in `backend/`. The backend sends each request to the reception's WhatsApp through [CallMeBot](https://www.callmebot.com). To switch it back on:

1. Render `<BookingForm />` in `BookingSection` again.
2. Set `CALLMEBOT_API_KEY` and `RECEPTION_WHATSAPP`.
3. Run the backend. During development, requests to `/api` are proxied to port 8000.

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

The backend's admin endpoints (`/api/appointments` and `/api/admin/send-appointment-list`) expose patient details. They return 404 unless `ADMIN_TOKEN` is set and the request sends the same value in an `X-Admin-Token` header.

## Environment variables

| Variable | Set in | Needed for |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | `.env` locally; Vercel project settings in production | The assistant |
| `CALLMEBOT_API_KEY`, `RECEPTION_WHATSAPP` | `backend/.env` | The online booking form, if it's switched back on |
| `MAIL_*` | `backend/.env` | Emailing the appointment list from the backend |
| `ADMIN_TOKEN` | `backend/.env` | The backend's admin endpoints, which return 404 without it |

## Deploy

`vercel.json` deploys three services as one Vercel project, with this folder as the project's root directory:

- `app` serves the prerendered website from `dist/`.
- `chat` serves `/api/chat`.
- `backend` is the Flask API. Only `POST /api/appointment` is routed to it, and nothing on the site calls it while the form is off.

Every other `/api` path returns 404 in production. Add `ANTHROPIC_API_KEY` in the Vercel project settings. To run everything locally the way Vercel does, use `vercel dev --local`.

---

<div align="center">
<sub>Designed and built by <a href="https://github.com/sheharzad-developer">Sheharzad Salahuddin</a> for Dental Syndicate, Lahore.</sub>
</div>
