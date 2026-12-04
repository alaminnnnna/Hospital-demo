# Hospital Demo

A Next.js clinic website demo by Almoo Studio.

Live demo: https://muse.ai/s/demo-website-xixa6mqxmxq2stxu/iBcTgTglEHjusRI0Bww8B5XIGa0eiE4Eann073Hs46U

## What is inside

- A long landing page for a dental practice
- Separate pages for treatments, visit details, the dentist, About, and booking
- A booking request builder with treatment, day, time, and contact details
- A theme picker with light, dark, glass, and colour options
- A phone layout with a floating tab bar
- Small tap feedback on supported devices

The booking form is a demo. It prepares a request summary in the browser and does not send patient data anywhere.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Deploy on Vercel

Import this repository in Vercel and deploy with the default Next.js settings. No environment variables are needed.

## Project files

- `app/page.tsx` — landing page
- `app/treatments/`, `app/visit/`, `app/doctor/`, `app/book/`, `app/about/` — route pages
- `app/components/Booking.tsx` — booking request builder
- `app/theme.tsx` — colour themes and tap feedback
- `app/data.ts` — treatments, times, questions, and demo photograph URLs
- `app/globals.css` — site styling and theme colours

Demo photographs load from their source URLs in `app/data.ts`. Replace them with the clinic's own photographs before a real launch.

## About Almoo Studio

Almoo Studio builds websites for clinics and service businesses that need clearer pages, easier enquiries, and a calmer booking flow.

Website: https://almoo.pro.bd/
