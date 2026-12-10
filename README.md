# Aurelia Residences

A luxury real-estate concept website built with Next.js, Three.js / React Three Fiber, and a Bun + Elysia API for viewing enquiries.

## Features
- Interactive 3D building with orbit controls
- Floor selector that highlights the selected level
- Floor-plan preview panel
- Day / sunset / night scene controls
- Responsive landing page and residence information
- Panoramic room viewer (demo panorama)
- Booking form that sends email through the Elysia backend using SMTP

## Requirements
- Node.js 20.9+ (recommended current LTS)
- Bun 1.x
- Git

## Run locally

### 1. Frontend
From the project root:

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

### 2. Backend
Open a second terminal:

```bash
cd backend
bun install
copy .env.example .env
```

Edit `backend/.env` with your SMTP details, then run:

```bash
bun run dev
```

The API runs at http://localhost:3001. Test http://localhost:3001/health.

For Gmail SMTP, enable 2-Step Verification on the Google account and create an App Password in Google Account security settings. Use the generated app password as `SMTP_PASS`, not your normal Gmail password. App Passwords may not be available for some managed or protected Google accounts.

## Environment variables

Frontend `.env.local`:
- `NEXT_PUBLIC_API_URL`: public URL of the Elysia API (local default `http://localhost:3001`).

Backend `backend/.env`:
- `PORT`: API port, defaults to 3001.
- `FRONTEND_ORIGIN`: exact deployed frontend origin, or comma-separated allowed origins.
- `SMTP_HOST`: SMTP server, Gmail uses `smtp.gmail.com`.
- `SMTP_PORT`: usually 587.
- `SMTP_SECURE`: `false` for STARTTLS on 587; `true` for implicit TLS on 465.
- `SMTP_USER`: SMTP account.
- `SMTP_PASS`: SMTP app password.
- `MAIL_FROM`: sender address/name.
- `BOOKING_TO`: inbox receiving viewing requests.
- `SEND_VISITOR_CONFIRMATION`: set `true` to send a confirmation to the visitor.

Never commit `.env`, `.env.local`, app passwords, or other secrets.

## Deploy

### Frontend — Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Set `NEXT_PUBLIC_API_URL` to the deployed backend URL (for example `https://your-api.onrender.com`).
4. Deploy.

### Backend — Render
1. Create a new **Web Service** from the same GitHub repository.
2. Set Root Directory to `backend`.
3. Runtime: Bun if available on your Render plan/runtime; otherwise use a Docker deployment with Bun.
4. Build command: `bun install`
5. Start command: `bun run start`
6. Add all variables from `backend/.env.example` in Render Environment.
7. Set `FRONTEND_ORIGIN` to your exact Vercel domain.
8. Deploy and check `/health`.

If your hosting provider does not offer Bun natively, use Docker with `oven/bun:1` as the base image.

## Assets and attribution
- 3D building: original procedural geometry created in `components/Experience.tsx` using Three.js primitives; no downloaded 3D model.
- Panoramic room demo: Unsplash image URL embedded in `public/tour.html`. Replace it with a properly licensed 360° equirectangular panorama before production; verify the source licence and attribution requirements.
- Fonts: Google Fonts, DM Sans and Playfair Display.
- Icons: Lucide React.
- The project name, branding, apartment data and building concept are fictional placeholders.

## Important before submission
- Configure SMTP and test the contact form using a real inbox.
- Replace placeholder contact details and demo panorama with licensed assets.
- Update README deployment URLs after publishing.
- Do not claim the booking email works until SMTP has been configured and tested.
