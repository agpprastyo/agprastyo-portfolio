# Refined Craftsmanship Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the portfolio from a plain, bare look into a refined Notion-style technical portfolio with visual depth, a vertical Git-branch timeline for experience & education, in-card project summaries with micro-elevation, category icons for skills, and polished developer section accents.

**Architecture:** Refactor existing React components (`About.jsx`, `Projects.jsx`, `ProjectCard.jsx`, `Home.jsx`, `Contact.jsx`) using Tailwind CSS utility classes and Lucide icons. All data remains client-side and authentic. No external dependencies added.

**Tech Stack:** React 18, Vite 5, Tailwind CSS 3.4, Lucide React, Framer Motion.

## Global Constraints

- Target domain: `agprastyo.com`
- Primary email: `me@agprastyo.com`
- Preserve authentic experience and project facts (no aggregate vanity metric pills).
- Node.js environment: Always run commands with `export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH"`.
- Zero warnings and zero errors on `npm run check` (ESLint) and `npm run build`.

---

### Task 1: Skills Matrix Category Icons & Badge Polish

**Files:**
- Modify: `src/components/About.jsx:1-199`

**Interfaces:**
- Consumes: `aboutData.skills` in `About.jsx`, Lucide icons (`Server`, `Database`, `ShieldCheck`, `Cloud`, `CheckCircle2`, `Layout`).
- Produces: Visual category icon integration on skill tabs and refined monospaced skill badges with subtle border contrast.

- [ ] **Step 1: Update Lucide icon imports and define category icon mapping in `About.jsx`**

Add icon imports from `lucide-react`:
```javascript
import { Download, Info, Server, Database, ShieldCheck, Cloud, CheckCircle2, Layout } from 'lucide-react';
```

Define category icons:
```javascript
const categoryIcons = {
    "Backend Development": Server,
    "Databases & Caching": Database,
    "Security": ShieldCheck,
    "DevOps & Cloud": Cloud,
    "Practices & Testing": CheckCircle2,
    "Frontend": Layout,
};
```

- [ ] **Step 2: Update skill tabs and badges in `About.jsx`**

Render category icon beside the label in the tab buttons:
```jsx
{aboutData.skills.map((skillGroup) => {
    const isActive = activeSkillGroup === skillGroup.category;
    const IconComponent = categoryIcons[skillGroup.category] || Server;
    return (
        <button
            key={skillGroup.category}
            onClick={() => setActiveSkillGroup(skillGroup.category)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] whitespace-nowrap rounded-md transition-all duration-150 ${
                isActive
                    ? 'bg-foreground text-background font-medium shadow-sm'
                    : 'text-muted-foreground hover:bg-secondary/80 hover:text-foreground border border-transparent'
            }`}
        >
            <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-background' : 'text-muted-foreground'}`} />
            <span>{skillGroup.category}</span>
        </button>
    );
})}
```

Refine the skill badge styling with crisp border and subtle hover state:
```jsx
<Badge
    variant="outline"
    className="font-mono text-xs font-normal rounded-[4px] bg-background border border-border/70 hover:border-foreground/40 shadow-xs px-2.5 py-1.5 text-foreground/85 flex items-center gap-1.5 transition-colors cursor-default"
>
    {skill.name}
</Badge>
```

- [ ] **Step 3: Verify linting and build**

Run:
```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run check && npm run build
```
Expected: 0 errors, 0 warnings, clean Vite build.

- [ ] **Step 4: Commit changes**

```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && git add src/components/About.jsx && git commit -m "feat(about): add category icons and polish skill badge styling"
```

---

### Task 2: Git-Branch Timeline for Experience & Education

**Files:**
- Modify: `src/components/About.jsx:200-244`

**Interfaces:**
- Consumes: `aboutData.experience`, `aboutData.education`, Lucide icons (`Briefcase`, `GraduationCap`).
- Produces: Git-commit branch timeline with active pulsating node for Dealls, historical nodes for previous roles, and academic node for university.

- [ ] **Step 1: Import Briefcase and GraduationCap in `About.jsx`**

Ensure `Briefcase` and `GraduationCap` are imported from `lucide-react`.

- [ ] **Step 2: Implement vertical Git timeline structure for Experience**

Replace the plain list in Experience with a vertical timeline tree:
```jsx
{/* Experience Section */}
<div className="pt-6">
    <div className="flex items-center gap-2 mb-6">
        <Briefcase className="w-4 h-4 text-muted-foreground" />
        <h3 className="text-xl font-semibold text-foreground">Experience</h3>
    </div>

    <div className="relative pl-6 sm:pl-8 border-l-2 border-border/60 ml-3 sm:ml-4 space-y-10">
        {aboutData.experience.map((job, index) => {
            const isCurrent = index === 0;
            return (
                <div key={index} className="relative group">
                    {/* Node Dot / Git Commit Node */}
                    <div className="absolute -left-[31px] sm:-left-[39px] top-1 flex items-center justify-center">
                        {isCurrent ? (
                            <span className="relative flex h-3.5 w-3.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-background"></span>
                            </span>
                        ) : (
                            <span className="h-3 w-3 rounded-full bg-muted-foreground/40 border-2 border-background group-hover:bg-foreground/70 transition-colors"></span>
                        )}
                    </div>

                    {/* Role Header */}
                    <div className="space-y-1 mb-2">
                        <div className="flex items-center gap-2.5 flex-wrap">
                            <h4 className="font-semibold text-base sm:text-lg text-foreground leading-snug">
                                {job.role}
                            </h4>
                            <Badge
                                variant="outline"
                                className="font-mono text-[11px] text-muted-foreground rounded-md border-border/60 py-0.5 px-2 bg-secondary/30"
                            >
                                {job.period}
                            </Badge>
                            {isCurrent && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                                    Current
                                </span>
                            )}
                        </div>
                        <p className="text-sm font-medium text-muted-foreground">
                            {job.company}
                        </p>
                    </div>

                    {/* Points */}
                    <ul className="list-disc list-outside ml-4 space-y-2 text-[14px] text-foreground/85 leading-relaxed">
                        {job.points.map((point, idx) => (
                            <li
                                key={idx}
                                dangerouslySetInnerHTML={{
                                    __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
                                }}
                            />
                        ))}
                    </ul>
                </div>
            );
        })}
    </div>
</div>
```

- [ ] **Step 3: Implement Git node structure for Education**

Connect Education as the continuing node on the timeline or dedicated academic branch node:
```jsx
{/* Education Section */}
<div className="pt-8">
    <div className="flex items-center gap-2 mb-6">
        <GraduationCap className="w-4 h-4 text-muted-foreground" />
        <h3 className="text-xl font-semibold text-foreground">Education</h3>
    </div>

    <div className="relative pl-6 sm:pl-8 border-l-2 border-border/60 ml-3 sm:ml-4">
        <div className="relative group">
            {/* Academic Node */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1 flex items-center justify-center">
                <span className="h-3 w-3 rounded-full bg-muted-foreground/40 border-2 border-background group-hover:bg-foreground/70 transition-colors"></span>
            </div>

            <div className="space-y-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="font-semibold text-base sm:text-lg text-foreground">
                        {aboutData.education.degree}
                    </h4>
                    <Badge
                        variant="outline"
                        className="font-mono text-[11px] text-muted-foreground rounded-md border-border/60 py-0.5 px-2 bg-secondary/30"
                    >
                        {aboutData.education.period}
                    </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                    {aboutData.education.school}
                </p>
            </div>
        </div>
    </div>
</div>
```

- [ ] **Step 4: Verify linting and build**

Run:
```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run check && npm run build
```
Expected: 0 errors, 0 warnings.

- [ ] **Step 5: Commit changes**

```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && git add src/components/About.jsx && git commit -m "feat(about): implement git-branch timeline for experience and education"
```

---

### Task 3: Project Data Enrichment & In-Card Summary Structure

**Files:**
- Modify: `src/components/Projects.jsx:1-103`

**Interfaces:**
- Consumes: Project items in `Projects.jsx`.
- Produces: Structured `summary` and `iconType` fields on each project item for `ProjectCard.jsx`.

- [ ] **Step 1: Add summary and iconType to project objects in `Projects.jsx`**

Update `projects` array:
```javascript
const projects = [
    {
        title: "POS Kasir \\- Full Stack Point of Sales | Personal Project",
        date: "June 2025 - Present",
        category: "Go",
        iconType: "store",
        summary: "Production-grade Point of Sales with real-time WebSocket sync, Redis cache-aside analytics, and single-port Go binary deployment.",
        stack: [
            "Go (Fiber v3)",
            "React 19",
            "PostgreSQL (sqlc)",
            "Redis",
            "WebSocket",
            "Sentry",
            "Cloudflare R2",
            "Docker",
            "GitHub Actions"
        ],
        description: [ ... ],
        githubUrl: "https://github.com/agpprastyo/POS-kasir",
        demoUrl: "https://pos-kasir.agprastyo.com",
        links: "..."
    },
    {
        title: "KirimKarya \\- Photo Delivery & Client Proofing Platform",
        date: "Mar 2026 - Present",
        category: "TypeScript",
        iconType: "layers",
        summary: "Photo delivery and client proofing platform featuring asynchronous BullMQ/Redis worker pipelines and automated S3 storage lifecycle jobs.",
        stack: [
            "Bun",
            "TypeScript",
            "Hono",
            "PostgreSQL (Drizzle ORM)",
            "Redis",
            "BullMQ",
            "S3",
            "SvelteKit"
        ],
        description: [ ... ],
        githubUrl: "https://github.com/agpprastyo/KirimKarya",
        demoUrl: null,
        links: "..."
    }
];
```

- [ ] **Step 2: Refine category filter tabs in `Projects.jsx`**

Render category filter pills with subtle Notion tab styling and count:
```jsx
<div className="flex items-center gap-1 border-b border-border/50 mb-5 pb-1">
    {categories.map(cat => {
        const count = cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length;
        const isActive = activeFilter === cat;
        return (
            <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                    isActive
                        ? 'bg-secondary text-foreground font-semibold'
                        : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                }`}
            >
                <span>{cat}</span>
                <span className="font-mono text-[10px] text-muted-foreground/70">({count})</span>
            </button>
        );
    })}
</div>
```

- [ ] **Step 3: Verify linting and build**

Run:
```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run check && npm run build
```
Expected: 0 errors, 0 warnings.

- [ ] **Step 4: Commit changes**

```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && git add src/components/Projects.jsx && git commit -m "feat(projects): add in-card summaries and refined category tabs"
```

---

### Task 4: Project Card Elevation, In-Card Summary & Micro-interactions

**Files:**
- Modify: `src/components/ProjectCard.jsx:1-208`

**Interfaces:**
- Consumes: `project` prop with `title`, `date`, `summary`, `stack`, `iconType`, `githubUrl`, `demoUrl`.
- Produces: Elevated card with hover lift, in-card summary display, distinct icon container, and bottom action bar with "Details →" indicator.

- [ ] **Step 1: Import Store and Layers icons in `ProjectCard.jsx`**

```javascript
import { ExternalLink, Github, FileCode, Store, Layers, X, ArrowUpRight } from "lucide-react";
```

Map icon types:
```javascript
const getProjectIcon = (iconType) => {
    switch (iconType) {
        case "store":
            return Store;
        case "layers":
            return Layers;
        default:
            return FileCode;
    }
};
```

- [ ] **Step 2: Update ProjectCard card layout with summary and micro-elevation**

Update outer card element:
```jsx
const ProjectIcon = getProjectIcon(project.iconType);

{/* Gallery Card View */}
<div
    className="group border border-border/70 rounded-lg overflow-hidden bg-card/50 hover:bg-secondary/30 hover:border-foreground/30 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
    onClick={() => setIsModalOpen(true)}
>
    <div className="p-5 flex flex-col gap-3">
        {/* Top Header Row */}
        <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
                <div className="p-2.5 bg-secondary/80 border border-border/60 rounded-md group-hover:bg-secondary group-hover:border-foreground/20 transition-colors">
                    <ProjectIcon className="w-5 h-5 text-foreground/80" />
                </div>
                <div>
                    <h3 className="font-semibold text-base leading-snug text-foreground group-hover:text-foreground transition-colors">
                        {project.title.split('\\-')[0].trim() || project.title}
                    </h3>
                    <p className="font-mono text-[11px] text-muted-foreground mt-0.5">{project.date}</p>
                </div>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground group-hover:text-foreground transition-colors shrink-0">
                Details <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
        </div>

        {/* In-Card Summary */}
        {project.summary && (
            <p className="text-[13px] text-muted-foreground leading-relaxed">
                {project.summary}
            </p>
        )}

        {/* Stack Preview */}
        <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.slice(0, 4).map((tech) => (
                <Badge
                    key={tech}
                    variant="outline"
                    className="font-mono text-[10px] font-normal rounded-sm bg-secondary/40 text-foreground/80 px-2 py-0.5 border-border/50 shadow-none"
                >
                    {tech}
                </Badge>
            ))}
            {project.stack.length > 4 && (
                <Badge
                    variant="outline"
                    className="font-mono text-[10px] font-normal rounded-sm bg-secondary/40 text-muted-foreground px-1.5 py-0.5 border-border/50 shadow-none"
                >
                    +{project.stack.length - 4} more
                </Badge>
            )}
        </div>
    </div>

    {/* Action Footer */}
    <div
        className="px-5 py-2.5 bg-secondary/20 border-t border-border/40 flex items-center justify-between gap-2"
        onClick={(e) => e.stopPropagation()}
    >
        <span className="text-[11px] text-muted-foreground font-mono">
            {project.category}
        </span>
        <div className="flex items-center gap-2">
            {source && (
                <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="h-7 px-2.5 text-xs gap-1.5 font-mono rounded bg-background hover:bg-secondary border-border/60 transition-colors"
                >
                    <a
                        href={source}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source</span>
                    </a>
                </Button>
            )}
            {demo && (
                <Button
                    asChild
                    variant="default"
                    size="sm"
                    className="h-7 px-2.5 text-xs gap-1.5 font-mono rounded transition-colors"
                >
                    <a
                        href={demo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                    </a>
                </Button>
            )}
        </div>
    </div>
</div>
```

- [ ] **Step 3: Refine Modal Styling in `ProjectCard.jsx`**

Use `ProjectIcon` in the modal icon header, maintain clean properties and bold description rendering.

- [ ] **Step 4: Verify linting and build**

Run:
```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run check && npm run build
```
Expected: 0 errors, 0 warnings.

- [ ] **Step 5: Commit changes**

```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && git add src/components/ProjectCard.jsx && git commit -m "feat(project-card): add in-card summary, micro-elevation hover, and refined actions"
```

---

### Task 5: Hero Properties, Developer Section Accents & Contact Polish

**Files:**
- Modify: `src/components/Home.jsx:1-112`
- Modify: `src/components/Contact.jsx:1-110`

**Interfaces:**
- Consumes: Existing layout components in `Home.jsx` and `Contact.jsx`.
- Produces: Polished Notion status pill in Hero, developer section accent headers (`// 01 About`, `// 02 Projects`, `// 03 Contact`), and bordered callout box for Contact.

- [ ] **Step 1: Update Hero status pill in `Home.jsx`**

Style the "Open to Work" status indicator as a clean Notion property pill:
```jsx
<div className="flex items-center gap-3 py-1.5 px-2 -mx-2 rounded-md hover:bg-secondary/40 transition-colors">
    <span className="flex items-center gap-2 text-muted-foreground w-32 flex-shrink-0">
        <Briefcase className="w-4 h-4" /> Status
    </span>
    <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        Open to Work
    </span>
</div>
```

- [ ] **Step 2: Add developer section accent indices in `Home.jsx` / component headers**

In `Home.jsx` or in the section wrappers:
Add subtle monospaced indices to section headers:
- About Me: `<span className="font-mono text-xs text-muted-foreground uppercase tracking-wider block mb-1">// 01 Overview</span>`
- Projects: `<span className="font-mono text-xs text-muted-foreground uppercase tracking-wider block mb-1">// 02 Showcase</span>`
- Contact: `<span className="font-mono text-xs text-muted-foreground uppercase tracking-wider block mb-1">// 03 Connect</span>`

- [ ] **Step 3: Polish Contact component in `Contact.jsx`**

Wrap direct contact info in a sleek card container with subtle border:
```jsx
<div className="p-4 rounded-lg border border-border/60 bg-secondary/20 space-y-3">
    <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2.5 text-foreground">
            <Mail className="w-4 h-4 text-muted-foreground" />
            <a href="mailto:me@agprastyo.com" className="text-sm font-medium hover:underline">me@agprastyo.com</a>
        </div>
        <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground px-2.5 py-1 rounded-md bg-background hover:bg-secondary border border-border/60 transition-colors focus-visible:outline-none cursor-pointer"
            title="Copy email to clipboard"
            aria-label={copied ? "Copied email address" : "Copy email address"}
        >
            {copied ? (
                <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">Copied!</span>
                </>
            ) : (
                <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                </>
            )}
        </button>
    </div>
    <div className="flex items-center gap-2.5 text-foreground/80 text-sm">
        <MapPin className="w-4 h-4 text-muted-foreground" />
        <span>Sleman, Yogyakarta, Indonesia</span>
    </div>
</div>
```

Ensure form inputs have clean borders and subtle focus rings:
```jsx
className="bg-background/50 border-border/60 hover:border-border focus:border-foreground/30 focus-visible:ring-1 focus-visible:ring-foreground/20 rounded-md transition-colors"
```

- [ ] **Step 4: Verify linting and build**

Run:
```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run check && npm run build
```
Expected: 0 errors, 0 warnings.

- [ ] **Step 5: Commit changes**

```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && git add src/components/Home.jsx src/components/Contact.jsx && git commit -m "feat: refine hero properties, section accents, and contact card"
```

---

### Task 6: Final Responsive Verification & Build Inspection

**Files:**
- Check: Entire codebase and build artifacts

**Interfaces:**
- Consumes: Built assets in `dist/`.
- Produces: Verified, cleanly styled portfolio ready for production.

- [ ] **Step 1: Run full lint check**

Run:
```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run check
```
Expected: 0 errors, 0 warnings.

- [ ] **Step 2: Run production build**

Run:
```bash
export PATH="$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && npm run build
```
Expected: Vite build succeeds with clean output.

- [ ] **Step 3: Verify static files in dist/**

Verify that `dist/index.html`, `dist/favicon.svg`, `dist/CNAME`, `dist/resume.pdf`, and `dist/assets/profile.webp` exist.

- [ ] **Step 4: Summary report & commit check**

Review git log to ensure clean, semantic commit history.
