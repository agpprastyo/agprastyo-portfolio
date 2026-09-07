# Design Spec: Portfolio Update & Domain Migration to agprastyo.com

**Date:** 2026-09-07  
**Author:** Agung Prasetyo / AI Assistant  
**Repository:** `agprastyo-portfolio`

---

## 1. Objective & Scope

Update the personal portfolio to reflect recent engineering milestones and domain changes:
1. **Domain & Email Migration:** Transition from `agprastyo.me` to `agprastyo.com`, updating email to `me@agprastyo.com` (with Cloudflare Email Routing), and adding GitHub Pages `CNAME`.
2. **Profile & Experience Update:** Add latest role as **Backend Engineering — Associate at Dealls – Jobs, CV & Mentoring** (June 2026 - Present), update Laris Studio end date to March 2026.
3. **Skills Refresh:** Include production technologies from Dealls work: Node.js, Express, MongoDB, Redis rate limiting & atomic counters, Kubernetes (GKE), Helm, ArgoCD, Cloudflare Turnstile, Unleash feature flags.
4. **Resume Asset:** Update `public/resume.pdf` with the newly generated `002_Agprastyo CV.pdf`.

---

## 2. Detailed Changes by File

### 2.1 Domain & DNS Files
- **`public/CNAME`** (New):
  Contains `agprastyo.com` to preserve custom domain configuration when deploying via `gh-pages`.
- **`README.md`**:
  Update live site link to `https://agprastyo.com`.
- **`src/components/Projects.jsx`**:
  Update POS Kasir demo link to `https://pos-kasir.agprastyo.com`.

### 2.2 Email & Contact Links
- **`src/components/Contact.jsx`**:
  - Update display text and mailto link to `me@agprastyo.com`.
  - Update mailto form submission action to target `me@agprastyo.com`.
- **`src/components/Sidebar.jsx`**:
  - Update email href to `mailto:me@agprastyo.com`.
- **`src/components/Home.jsx`**:
  - Update email social icon href to `mailto:me@agprastyo.com`.
- **`cv_me/cv-source.html`**:
  - Update contact email to `me@agprastyo.com` and portfolio link to `agprastyo.com`.

### 2.3 Profile & Experience (`src/components/About.jsx`)
- **Summary**:
  Update bio to emphasize backend engineering across 18+ Go & Node.js microservices serving 10M+ users and 100K+ listings.
- **Experience**:
  - Prepend **Backend Engineering — Associate at Dealls** (June 2026 - Present).
  - Update **Staff Photographer (Laris Studio)** period from `July 2021 - Present` to `July 2021 - March 2026`.
- **Skills**:
  - Backend: Add Node.js, Express, Wire (Dependency Injection), Casbin.
  - Databases: Add MongoDB (Aggregation Pipeline), Mongoose, Redis (Rate Limiting, Atomic Counters), Query Optimization.
  - Security (New category): Cloudflare Turnstile, OTP & Tiered Rate Limiting, Input Sanitization, Multi-tenant Authorization, Sensitive Data Masking, API Security.
  - DevOps: Add Kubernetes (GKE), Helm, ArgoCD (GitOps), HPA Tuning & Resource Rightsizing, SOPS.
  - Practices: Add Feature Flags (Unleash), Testcontainers, mockgen, Trunk-based Release.

### 2.4 Assets
- Replace `public/resume.pdf` with `cv_me/002_Agprastyo CV.pdf`.

---

## 3. Verification Plan
1. Validate syntax and React build: `npm run check` and `npm run build`.
2. Verify all instances of old email (`prasetyo.agpr@gmail.com`) and old domain (`agprastyo.me`) are updated appropriately.
3. Test layout and responsiveness.
