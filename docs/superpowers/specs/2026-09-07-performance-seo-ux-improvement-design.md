# Design Spec: Performance, SEO, and UX Improvements for agprastyo.com

**Date:** 2026-09-07  
**Author:** Agung Prasetyo / AI Assistant  
**Repository:** `agprastyo-portfolio`

---

## 1. Objective & Scope

Improve the portfolio website's initial loading speed, SEO visibility, and user interaction without altering the clean, single-page minimalist structure.

Specifically:
1. **Eliminate Loading Delays:** Remove the blocking full-screen CSS preloader from `index.html` and drop unused Google Font `Tektur` to achieve instant First Contentful Paint.
2. **SEO & Social Share Cards:** Add comprehensive OpenGraph and Twitter card meta tags, title descriptions, and custom developer SVG favicon.
3. **Hero Metrics:** Introduce high-impact engineering stat pills (`18+ Microservices`, `10M+ Users Scale`, `40+ K8s Workloads`, `Go & Node.js Core`) directly under the hero tagline.
4. **Project Card CTAs:** Replace plain text markdown links in project cards with clean interactive action buttons (`Source Code` and `Live Demo`).
5. **Contact UX:** Add a "Copy Email" button with instant visual feedback ("Copied!") alongside the existing mailto action.
6. **Dependency Cleanup:** Remove unused npm dependencies (`swiper`, `react-icons`, `react-error-boundary`).

---

## 2. Component & File Changes

### 2.1 `index.html`
- Remove `.preloader-container` and its CSS rules inside `#root`.
- Remove Google Fonts `Tektur` `<link>` elements.
- Add `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`.
- Add OpenGraph meta tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) and Twitter meta tags (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`).

### 2.2 `public/favicon.svg`
- Create a crisp, modern SVG favicon with dark/light mode compatible colors and a minimal code symbol `</>`.

### 2.3 `src/components/Home.jsx`
- Add metric highlight pills below the tagline:
  - 18+ Microservices
  - 10M+ Users Scale
  - 40+ K8s Workloads
  - Go & Node.js Core
- Styled with subtle borders, muted badges, and clean monospace font.

### 2.4 `src/components/ProjectCard.jsx`
- Replace markdown text parsing for links with structured interactive buttons (`Button` component from `./ui/button`).
- Include GitHub icon for source code and ExternalLink icon for live demos.

### 2.5 `src/components/Contact.jsx`
- Add a copy button next to the email address with state tracking (`copied`, `setCopied`).
- On click: `navigator.clipboard.writeText('me@agprastyo.com')` with a 2-second timeout to reset back to the default icon.

### 2.6 `package.json`
- Remove unused packages: `swiper`, `react-icons`, `react-error-boundary`.
- Run `npm install` and ensure clean audit and package-lock sync.

---

## 3. Verification & Testing

1. **Linting:** Run `npm run check` with zero warnings or errors.
2. **Build:** Run `npm run build` and ensure `dist/` builds cleanly.
3. **Asset Verification:** Verify `dist/favicon.svg` and meta tags exist in `dist/index.html`.
4. **Interactive Verification:** Test clipboard copy behavior and interactive button links.
