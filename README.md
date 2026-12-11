# Agung Prasetyo's Personal Portfolio Website

Welcome to the source code for my personal website portfolio! This site showcases my skills, projects, and contact information as a backend developer.

**Live Site:** [https://agprastyo.com/](https://agprastyo.com/)

---

## Tech Stack
- React
- Vite
- TailwindCSS

## Getting Started

To run this project locally:

```bash
npm install
```

> Make sure you are running Node.js 22 or newer.

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Testing & Linting

```bash
npm test
npm run check
```

## Resume Hosting

The resume PDF is hosted externally on Cloudflare R2 at `https://assets.agprastyo.com/Agung_Prasetyo_Backend_Engineer_Resume.pdf` rather than committed to the repository.

## Contact Form (Cloudflare Pages Function)

The contact form submits to `/api/contact` (`functions/api/contact.js`), which verifies the Cloudflare Turnstile token via `siteverify` and sends emails via the [Resend](https://resend.com/) REST API.

Set `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, and `VITE_TURNSTILE_SITE_KEY` in your Cloudflare Pages project settings (or in `.dev.vars` / `.env` when testing locally with `wrangler pages dev`). See `.env.example` for reference.

