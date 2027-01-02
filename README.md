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

The resume PDF is hosted externally on Cloudflare R2 at `https://assets.agprastyo.com/Agung_Prasetyo_Software_Engineer_Resume.pdf` rather than committed to the repository.

- **Download Resume** is the primary action of the resume split button and links to the same-origin endpoint `/api/resume` (`functions/api/resume.js`). The Pages Function proxies the PDF from R2 and responds with `Content-Type: application/pdf` and `Content-Disposition: attachment; filename="Agung_Prasetyo_Software_Engineer_Resume.pdf"`, so browsers download the unchanged file instead of opening it.
- The adjacent dropdown segment opens **View in browser**, which links directly to the R2 PDF and opens it in a new tab. It is keyboard accessible (Enter/Space, arrow keys, Escape) and closes on outside click.

No extra Cloudflare configuration is required: `/api/*` is already routed to Pages Functions by `public/_routes.json`, and the function needs no bindings or secrets. Deploying the site (or previewing the branch build) publishes `/api/resume` automatically. If the resume file is moved in R2, update `RESUME_URL` in `functions/api/resume.js` and the resume links in `src/components/About.jsx` together.

## Contact Form (Cloudflare Pages Function)

The contact form submits to `/api/contact` (`functions/api/contact.js`), which verifies the Cloudflare Turnstile token via `siteverify` and sends emails via the [Resend](https://resend.com/) REST API.

Set `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, and `VITE_TURNSTILE_SITE_KEY` in your Cloudflare Pages project settings (or in `.dev.vars` / `.env` when testing locally with `wrangler pages dev`). See `.env.example` for reference.

