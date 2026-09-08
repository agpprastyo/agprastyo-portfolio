# Design Spec: Refined Craftsmanship Portfolio Redesign

**Date**: 2026-09-08  
**Topic**: Refined Craftsmanship (Notion-Inspired Minimalist Polish & Micro-interactions)  
**Target Repository**: `agprastyo-portfolio`  
**Domain**: `agprastyo.com`  

---

## 1. Context & Motivation

The portfolio currently adheres to a clean Notion-inspired aesthetic, but feels "terlalu polos" (too plain/bare). Rather than adding ostentatious terminal gimmicks, aggregate vanity numbers, or loud bento grids, this redesign implements **Concept 3: Refined Craftsmanship**. 

The goal is to provide authentic visual depth, structured visual hierarchy, and tactile micro-interactions while preserving the understated, honest, and professional identity of a Go and Node.js backend engineer.

---

## 2. Core Architectural & UI Changes

### 2.1 Git-Branch Timeline for Experience & Education (`src/components/About.jsx`)
- **Vertical Git Tree Connector**:
  - Replace flat bullet lists with a vertical branch timeline line (`border-l-2 border-border/60`).
  - Nodes placed along the vertical stem:
    - **Active Commit Node (Dealls — Present)**: Circular node with an active emerald pulsing ring (`relative flex h-3 w-3 ... animate-ping / rounded-full bg-emerald-500`), indicating current employment.
    - **Historical Nodes (Solusi Digital Handal, Laris Studio)**: Crisp monochrome commit nodes with inner dots.
    - **Academic Node (Universitas Siber Muhammadiyah)**: Dedicated educational terminal node with graduation cap accent.
- **Card / Block Metadata Layout**:
  - Role title, company name, location/mode badge (`On-site`, `Distance Learning`), and duration badge (`font-mono text-xs`).
  - Responsibilities and impact points formatted with clean typography, highlighted bold keywords, and generous readability line height (`leading-relaxed text-[14px] text-foreground/85`).

### 2.2 Skills Matrix Polish (`src/components/About.jsx`)
- **Category Icons**:
  - Add relevant Lucide icons to skill tabs (`Server` for Backend, `Database` for Databases & Caching, `ShieldCheck` for Security, `Cloud` for DevOps & Cloud, `CheckCircle2` for Practices & Testing, `Layout` for Frontend).
- **Badge Styling**:
  - Refined monospace badges (`font-mono text-xs`) with subtle borders (`border-border/70 hover:border-foreground/40 transition-colors`).
  - Retain instant hover tooltips showing descriptive context for each technology.

### 2.3 Project Card Elevation & In-Card Summary (`src/components/Projects.jsx` & `src/components/ProjectCard.jsx`)
- **Project Data Enhancement (`Projects.jsx`)**:
  - Add concise 1-2 sentence `summary` for each project to be visible directly on the card:
    - POS Kasir: *"Full-stack Point of Sales with real-time WebSocket sync, Redis cache-aside analytics, and single-port Go binary deployment."*
    - KirimKarya: *"Photo delivery & proofing backend with asynchronous BullMQ/Redis worker pipelines and S3 asset lifecycle automation."*
  - Add `iconType` field to specify project-specific icons (`Store` or `Server` for POS, `FolderArchive` or `Layers` for KirimKarya).
- **Card Craftsmanship (`ProjectCard.jsx`)**:
  - Micro-elevation and subtle hover lift: `hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 border-border/70 hover:border-foreground/30`.
  - Icon container with subtle tinted background and border.
  - In-card summary rendered directly below the title, eliminating the empty feeling of the project grid.
  - Tech badges preview rendered with clean monospaced styling.
  - Bottom action bar:
    - Clickable **Source Code** and **Live Demo** buttons (`e.stopPropagation()` so button click doesn't trigger modal).
    - Visual cue: subtle "Details →" button/indicator to signal modal availability.
- **Modal Polish**:
  - Cohesive styling with backdrop blur, rounded-xl borders, clean Notion database property list, and structured impact bullets.

### 2.4 Section Polish & Header Accents (`src/components/Home.jsx`, `src/components/Contact.jsx`)
- **Section Headers**:
  - Add subtle monospaced section indices to main headings (`// 01 About`, `// 02 Projects`, `// 03 Contact` or subtle accent dots) for cohesive developer aesthetics.
- **Hero Properties**:
  - Status property styled with a polished pill container (`inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium border border-border/60 bg-secondary/30`).
- **Contact Card Polish (`Contact.jsx`)**:
  - Wrap direct contact methods in a structured card with clean borders.
  - Inputs styled with crisp focus rings and subtle hover states.
  - Copy email feedback button maintained with quick checkmark toggle.

---

## 3. Scope & Non-Goals

- **Non-Goals**:
  - No bloated aggregate vanity metrics (e.g., "18+ Microservices", "10M+ Users" pills in Hero).
  - No distracting glowing terminal canvas animations or heavy external widget libraries.
  - No changes to routing or hosting (stays single-page Vite SPA with Cloudflare Pages).
  - No modification to existing authentic career and project facts.

---

## 4. Verification & Testing

1. **Linting & Code Quality**:
   - `export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run check` must pass with 0 errors and 0 warnings.
2. **Build Verification**:
   - `export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run build` must compile cleanly into `dist/`.
3. **UX & Responsive Verification**:
   - All interactive elements (tabs, modal, buttons, copy button) function cleanly.
   - Mobile view (screens < 640px) aligns properly without horizontal overflow in the git timeline or project cards.
