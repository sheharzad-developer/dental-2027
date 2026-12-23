# Dental Syndicate

Website for Dental Syndicate, DHA Phase 8, Lahore. Built with React, TypeScript, Tailwind CSS, Framer Motion and Lucide React.

- `src/data/site.ts` holds all clinic content: services, doctors, hours and opening schedule, statistics, reviews and SEO
- `src/components/` holds the layout and page sections. `OpenStatus.tsx` shows a live "Open now" status in Lahore time, using the logic in `src/lib/hours.ts`
- `src/pages/` holds the routes
- `scripts/prerender.mjs` writes a static HTML file for each route during the build
- `scripts/optimize-images.mjs` regenerates `public/images/` from the originals in `public/static/images/` (`npm run images`)
- `backend/` is the Flask API for the online booking form, which is switched off for now (see below)
- `archive/react-port-v1/` is the earlier React port of the old design, kept for reference and not part of the build

## Run the frontend

```bash
npm install
npm run dev
```

To check a production build, serve `dist/` with a static server, such as `npx serve dist`. `vite preview` serves the home page for routes it doesn't recognise, which shows false hydration errors.

## AI assistant

The chat widget calls `api/chat.ts`, a Vercel function that needs an Anthropic API key. Copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY` for local development, or add it in the Vercel project settings. `npm run dev` runs the function locally. Its knowledge comes from `src/data/site.ts`, and its rules are in `server/chatPrompt.ts`.

## Booking

Patients book on WhatsApp or by phone. The booking section (`BookingSection` in `src/components/sections.tsx`) links to both, and each service has a "Book on WhatsApp" link with a message already written.

The online booking form is switched off for now. Its code is kept: `src/components/BookingForm.tsx`, `src/lib/booking.ts` and the Flask backend in `backend/`, which sends each request to the reception WhatsApp through [CallMeBot](https://www.callmebot.com). To switch it back on, render `<BookingForm />` in `BookingSection` again, then set `CALLMEBOT_API_KEY` and `RECEPTION_WHATSAPP`.

To run the backend locally (requests to `/api` are proxied to port 8000 during development):

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

The backend's admin endpoints (`/api/appointments`, `/api/admin/send-appointment-list`) expose patient details. They return 404 unless `ADMIN_TOKEN` is set and the request sends the same value in an `X-Admin-Token` header.

## Deploy

`vercel.json` deploys three services as one Vercel project, so set this folder as the project's Root Directory:

- `app` serves the website
- `chat` serves `/api/chat`
- `backend` is Flask. Only `POST /api/appointment` is routed to it, and nothing on the site calls it while the form is off

Every other `/api` path returns 404 in production. Add `ANTHROPIC_API_KEY` in the Vercel project settings. Run everything locally with `vercel dev --local`.

If the site moves to a custom domain, update `SITE_URL` in `src/data/site.ts`, and the URLs in `index.html` and `public/robots.txt`.
