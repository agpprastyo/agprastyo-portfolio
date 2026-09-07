# Performance, SEO, and UX Improvements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Eliminate loading latency, optimize SEO/social sharing cards, display key backend engineering metrics in Hero, add interactive buttons to project cards, enhance contact with a quick copy button, and remove unused npm dependencies.

**Architecture:** Single-page React application powered by Vite, Tailwind CSS, and Lucide React icons. Static assets and meta tags configured directly in `index.html` and `public/`.

**Tech Stack:** React 18, Vite 5, Tailwind CSS, Lucide React, Framer Motion.

## Global Constraints
- Target domain: `agprastyo.com`
- Primary email: `me@agprastyo.com`
- Keep page minimalist and clean (About, Projects, Contact)
- All commands require PATH containing Node.js: `export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH"`
- Zero warnings/errors on `npm run check`

---

### Task 1: Preloader Removal, Font Optimization & Favicon Creation

**Files:**
- Create: `public/favicon.svg`
- Modify: `index.html:9-12, 35-89`

- [ ] **Step 1: Create `public/favicon.svg` with modern developer monogram**

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="6" fill="#18181b"/>
  <path d="M10 11L5 16L10 21M22 11L27 16L22 21M18 9L14 23" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

- [ ] **Step 2: Update `index.html` to remove blocking preloader & unused font, and link favicon**

Remove:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Tektur:wdth,wght@100,400..900&display=swap" rel="stylesheet">
```
Add:
```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```
And replace `#root` contents in `index.html`:
```html
<body>
    <div id="root"></div>
    <script src="./src/main.jsx" type="module"></script>
</body>
```

- [ ] **Step 3: Run lint check to verify `index.html` integration**
Run: `export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run check`
Expected: Pass with 0 warnings.

- [ ] **Step 4: Commit Task 1**
```bash
git add public/favicon.svg index.html
git commit -m "perf: remove blocking preloader and unused font, add SVG favicon"
```

---

### Task 2: OpenGraph & Twitter Card SEO Metadata

**Files:**
- Modify: `index.html:5-18`

- [ ] **Step 1: Add OpenGraph and Twitter card meta tags to `index.html`**

```html
    <title>Agung Prasetyo — Backend Engineer</title>
    <meta name="description" content="Backend Engineer specializing in Go and Node.js microservices with production experience across 18+ services, 10M+ users scale, and Kubernetes." />
    <meta name="author" content="Agung Prasetyo" />

    <!-- Open Graph / Facebook / LinkedIn / WhatsApp -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://agprastyo.com/" />
    <meta property="og:title" content="Agung Prasetyo — Backend Engineer" />
    <meta property="og:description" content="Backend Engineer specializing in Go and Node.js microservices with production experience across 18+ services, 10M+ users scale, and Kubernetes." />
    <meta property="og:image" content="https://agprastyo.com/assets/profile.webp" />

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="https://agprastyo.com/" />
    <meta name="twitter:title" content="Agung Prasetyo — Backend Engineer" />
    <meta name="twitter:description" content="Backend Engineer specializing in Go and Node.js microservices with production experience across 18+ services, 10M+ users scale, and Kubernetes." />
    <meta name="twitter:image" content="https://agprastyo.com/assets/profile.webp" />
```

- [ ] **Step 2: Commit Task 2**
```bash
git add index.html
git commit -m "seo: add OpenGraph and Twitter card metadata for social preview"
```

---

### Task 3: Hero Section Metric Highlights

**Files:**
- Modify: `src/components/Home.jsx:30-45`

- [ ] **Step 1: Add backend metric stat pills in `Home.jsx`**

Import icons from `lucide-react`: `Server, Users, Layers, Cpu`.
Add metric items below the tagline:
```jsx
<div className="flex flex-wrap gap-2 mb-6">
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/40 text-foreground/80 text-[12px] font-mono border border-border/50">
        <Server className="w-3.5 h-3.5 text-emerald-500" />
        18+ Microservices
    </span>
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/40 text-foreground/80 text-[12px] font-mono border border-border/50">
        <Users className="w-3.5 h-3.5 text-blue-500" />
        10M+ Users Scale
    </span>
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/40 text-foreground/80 text-[12px] font-mono border border-border/50">
        <Layers className="w-3.5 h-3.5 text-amber-500" />
        40+ K8s Workloads
    </span>
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/40 text-foreground/80 text-[12px] font-mono border border-border/50">
        <Cpu className="w-3.5 h-3.5 text-purple-500" />
        Go & Node.js Core
    </span>
</div>
```

- [ ] **Step 2: Run lint check**
Run: `npm run check`
Expected: Pass.

- [ ] **Step 3: Commit Task 3**
```bash
git add src/components/Home.jsx
git commit -m "feat: add backend engineering metric highlight badges to Hero"
```

---

### Task 4: Project Card Interactive Action Buttons

**Files:**
- Modify: `src/components/Projects.jsx:5-65`
- Modify: `src/components/ProjectCard.jsx`

- [ ] **Step 1: Update `projects` data in `src/components/Projects.jsx` to include structured links**

```javascript
githubUrl: "https://github.com/agpprastyo/POS-kasir",
demoUrl: "https://pos-kasir.agprastyo.com",
```
and for KirimKarya:
```javascript
githubUrl: "https://github.com/agpprastyo/KirimKarya",
demoUrl: null,
```

- [ ] **Step 2: Update `ProjectCard.jsx` to render sleek action buttons**

Render interactive buttons with `Github` and `ExternalLink` icons at the bottom of the card instead of plain parsed markdown links.

- [ ] **Step 3: Run lint check**
Run: `npm run check`
Expected: Pass.

- [ ] **Step 4: Commit Task 4**
```bash
git add src/components/Projects.jsx src/components/ProjectCard.jsx
git commit -m "feat: replace markdown links with interactive action buttons in ProjectCard"
```

---

### Task 5: Contact Section Quick Copy Email

**Files:**
- Modify: `src/components/Contact.jsx:15-30`

- [ ] **Step 1: Add copy to clipboard state and button in `Contact.jsx`**

```jsx
const [copied, setCopied] = useState(false);

const handleCopy = () => {
    navigator.clipboard.writeText("me@agprastyo.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
};
```
Add Copy/Check button beside email with tooltip/feedback.

- [ ] **Step 2: Run lint check**
Run: `npm run check`
Expected: Pass.

- [ ] **Step 3: Commit Task 5**
```bash
git add src/components/Contact.jsx
git commit -m "feat: add copy email to clipboard with instant feedback in Contact section"
```

---

### Task 6: Unused Dependency Cleanup & Final Build Verification

**Files:**
- Modify: `package.json`
- Test: `dist/`

- [ ] **Step 1: Remove `swiper`, `react-icons`, and `react-error-boundary` from `package.json`**
- [ ] **Step 2: Run `npm install`**
- [ ] **Step 3: Run `npm run check` and `npm run build`**
- [ ] **Step 4: Verify `dist/index.html`, `dist/favicon.svg`, `dist/CNAME`**
- [ ] **Step 5: Commit Task 6**
```bash
git add package.json package-lock.json
git commit -m "chore: purge unused dependencies and rebuild assets"
```
