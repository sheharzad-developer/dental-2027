# Dental Syndicate

Website for Dental Syndicate, DHA Phase 8, Lahore. Built with React, TypeScript, Tailwind CSS, Framer Motion and Lucide React.

- `src/data/site.ts` holds all clinic content: services, doctors, hours, statistics, reviews and SEO
- `src/components/` holds the layout, page sections and booking form
- `src/pages/` holds the routes
- `scripts/prerender.mjs` writes a static HTML file for each route during the build
- `scripts/optimize-images.mjs` regenerates `public/images/` from the originals in `public/static/images/` (`npm run images`)
- `backend/` is the Flask API for appointments and the admin page
- `archive/react-port-v1/` is the earlier React port of the old design, kept for reference and not part of the build

## Run the frontend

```bash
npm install
npm run dev
```

To check a production build, serve `dist/` with a static server, such as `npx serve dist`. `vite preview` serves the home page for routes it doesn't recognise, which shows false hydration errors.

## AI assistant

The chat widget calls `api/chat.ts`, a Vercel function that needs an Anthropic API key. Copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY` for local development, or add it in the Vercel project settings. `npm run dev` runs the function locally. Its knowledge comes from `src/data/site.ts`, and its rules are in `server/chatPrompt.ts`.

## Run the backend

The booking form and `/admin/appointments` need it. Requests are proxied to port 8000 during development.

A booking is sent to the reception WhatsApp through [CallMeBot](https://www.callmebot.com), set by `CALLMEBOT_API_KEY` and `RECEPTION_WHATSAPP`. The message has an accept link that opens a chat with the patient with the confirmation written, using the date and time the patient chose. If the message can't be sent, the form asks the patient to send their details on WhatsApp themselves.

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```


## Deploy

`vercel.json` deploys three services as one Vercel project, so set this folder as the project's Root Directory:

- `app` serves the website
- `chat` serves `/api/chat`
- `backend` is Flask. Only `POST /api/appointment` is public

Every other `/api` path returns 404 in production, including the admin routes, because they have no login. Add `ANTHROPIC_API_KEY`, `CALLMEBOT_API_KEY` and `RECEPTION_WHATSAPP` in the Vercel project settings. Run everything locally with `vercel dev --local`.

If the site moves to a custom domain, update `SITE_URL` in `src/data/site.ts`, and the URLs in `index.html` and `public/robots.txt`.
