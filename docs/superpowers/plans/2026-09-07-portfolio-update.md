# Portfolio Update & agprastyo.com Domain Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update portfolio web to feature the Dealls Backend Associate role, refreshed skills and summary, new resume PDF, and migrate domain and email references to `agprastyo.com` and `me@agprastyo.com`.

**Architecture:** Static React SPA powered by Vite and Tailwind CSS. All content updates are applied to data structures and components within `src/components/` and static assets in `public/`.

**Tech Stack:** React 18, Vite 5, Tailwind CSS, Lucide React, Framer Motion.

## Global Constraints
- Target domain: `agprastyo.com`
- Contact email: `me@agprastyo.com`
- Preserve clean git history and valid linting (`npm run check`)

---

### Task 1: Domain, DNS & Resume Assets

**Files:**
- Create: `public/CNAME`
- Replace: `public/resume.pdf` with `cv_me/002_Agprastyo CV.pdf`
- Modify: `README.md`

- [ ] **Step 1: Create `public/CNAME` with `agprastyo.com`**
- [ ] **Step 2: Copy `cv_me/002_Agprastyo CV.pdf` to `public/resume.pdf`**
- [ ] **Step 3: Update `README.md` live site link to `https://agprastyo.com`**
- [ ] **Step 4: Verify files exist and CNAME content is correct**
- [ ] **Step 5: Git commit assets**

---

### Task 2: Contact Information & Email References Migration

**Files:**
- Modify: `src/components/Contact.jsx`
- Modify: `src/components/Sidebar.jsx`
- Modify: `src/components/Home.jsx`
- Modify: `cv_me/cv-source.html`

- [ ] **Step 1: Update email in `Contact.jsx` to `me@agprastyo.com` (both text display and mailto action)**
- [ ] **Step 2: Update email in `Sidebar.jsx` social link to `mailto:me@agprastyo.com`**
- [ ] **Step 3: Update email in `Home.jsx` header social links to `mailto:me@agprastyo.com`**
- [ ] **Step 4: Update `cv_me/cv-source.html` email to `me@agprastyo.com` and URL to `portfolio.agprastyo.com` or `agprastyo.com`**
- [ ] **Step 5: Git commit contact updates**

---

### Task 3: Projects Link & Status Update

**Files:**
- Modify: `src/components/Projects.jsx`

- [ ] **Step 1: Update POS Kasir live demo link in `Projects.jsx` to `https://pos-kasir.agprastyo.com`**
- [ ] **Step 2: Verify project card renders without errors**
- [ ] **Step 3: Git commit projects update**

---

### Task 4: Profile, Skills, and Experience Update in About Component

**Files:**
- Modify: `src/components/About.jsx`

- [ ] **Step 1: Update `aboutData.summary` with the new bio highlighting 18+ microservices, 10M+ users, and 100K+ listings**
- [ ] **Step 2: Update `aboutData.skills` to include Security category and new technologies (Node.js, Express, Wire, Casbin, MongoDB, GKE, Helm, ArgoCD, Unleash)**
- [ ] **Step 3: Add Dealls Backend Engineering — Associate role to `aboutData.experience` and update Laris Studio end date to March 2026**
- [ ] **Step 4: Verify rendering and state transitions**
- [ ] **Step 5: Git commit about component update**

---

### Task 5: Build Verification & Lint Check

**Files:**
- Run: `npm run check`
- Run: `npm run build`

- [ ] **Step 1: Ensure Node.js & npm environment is set up**
- [ ] **Step 2: Run `npm install`**
- [ ] **Step 3: Run `npm run check` (ESLint)**
- [ ] **Step 4: Run `npm run build` (Vite)**
- [ ] **Step 5: Final git status check and verification**
