import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Badge } from "./ui/badge";
import { Download, Eye, Info, Server, Database, ShieldCheck, Cloud, CheckCircle2, Layout, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';
import { Button } from "./ui/button";

const categoryIcons = {
    "Backend Development": Server,
    "Databases & Caching": Database,
    "Security": ShieldCheck,
    "DevOps & Cloud": Cloud,
    "Practices & Testing": CheckCircle2,
    "Frontend": Layout,
};

const SkillBadge = ({ name, desc }) => {
    const badgeRef = useRef(null);
    const tooltipRef = useRef(null);
    const tooltipId = useId();
    const [isTooltipOpen, setIsTooltipOpen] = useState(false);
    const [tooltipPosition, setTooltipPosition] = useState({
        left: 0,
        top: 0,
        arrowLeft: 0,
        placement: "top",
    });

    useLayoutEffect(() => {
        if (!isTooltipOpen) return undefined;

        const updatePosition = () => {
            const badge = badgeRef.current;
            const tooltip = tooltipRef.current;
            if (!badge || !tooltip) return;

            const badgeRect = badge.getBoundingClientRect();
            const tooltipWidth = tooltip.offsetWidth;
            const tooltipHeight = tooltip.offsetHeight;
            const viewportWidth = window.innerWidth;
            const gutter = 12;
            const gap = 8;
            const badgeCenter = badgeRect.left + badgeRect.width / 2;
            const idealLeft = badgeCenter - tooltipWidth / 2;
            const clampedLeft = Math.max(
                gutter,
                Math.min(idealLeft, viewportWidth - gutter - tooltipWidth)
            );
            const placement =
                badgeRect.top - tooltipHeight - gap >= gutter ? "top" : "bottom";
            const top =
                placement === "top"
                    ? badgeRect.top - tooltipHeight - gap
                    : badgeRect.bottom + gap;
            const arrowLeft = Math.max(
                14,
                Math.min(badgeCenter - clampedLeft, tooltipWidth - 14)
            );

            setTooltipPosition({
                left: clampedLeft - badgeRect.left,
                top: top - badgeRect.top,
                arrowLeft,
                placement,
            });
        };

        updatePosition();
        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);
        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };
    }, [isTooltipOpen]);

    return (
        <div
            ref={badgeRef}
            data-skill-badge="true"
            className="group/tip relative rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            tabIndex={0}
            aria-describedby={tooltipId}
            onMouseEnter={() => setIsTooltipOpen(true)}
            onMouseLeave={() => setIsTooltipOpen(false)}
            onFocus={() => setIsTooltipOpen(true)}
            onBlur={() => setIsTooltipOpen(false)}
        >
            <Badge
                variant="outline"
                className="font-mono text-xs font-normal rounded-[4px] bg-background border border-border/70 hover:border-foreground/40 shadow-xs px-2.5 py-1.5 text-foreground/85 flex items-center gap-1.5 transition-colors cursor-default"
            >
                {name}
            </Badge>
            <span
                ref={tooltipRef}
                id={tooltipId}
                role="tooltip"
                style={{ left: tooltipPosition.left, top: tooltipPosition.top }}
                className={`pointer-events-none absolute z-[120] w-max max-w-[min(18rem,calc(100vw-2rem))] whitespace-normal text-left px-3 py-2 text-[12px] font-medium leading-snug text-primary-foreground bg-foreground rounded-md shadow-lg border border-background/10 transition-opacity duration-150 ${isTooltipOpen ? "block opacity-100" : "hidden opacity-0"}`}
            >
                {desc}
                <span
                    aria-hidden="true"
                    style={{ left: tooltipPosition.arrowLeft }}
                    className={`absolute -translate-x-1/2 border-[6px] border-transparent ${
                        tooltipPosition.placement === "top"
                            ? "top-full border-t-foreground"
                            : "bottom-full border-b-foreground"
                    }`}
                />
            </span>
        </div>
    );
};

const About = () => {
    const resumeUrl = "https://assets.agprastyo.com/Agung_Prasetyo_Software_Engineer_Resume.pdf";
    const resumeDownloadUrl = "/api/resume";
    const resumeFilename = "Agung_Prasetyo_Software_Engineer_Resume.pdf";

    const aboutData = {
        summary: "Backend Engineer specializing in **Go (Golang)** and **Node.js / TypeScript** microservices. Previously delivered production features across distributed services at Dealls, owning the full lifecycle from API design and PostgreSQL/MongoDB optimization to Redis caching, automated testing (Testcontainers, mockgen), and Helm/ArgoCD deployment. Experienced in building resilient RESTful APIs, WebSockets, and tiered rate limiting, with **Claude Code** integrated into daily agentic development workflows.",
        skills: [
            {
                category: "Backend Development",
                items: [
                    { name: "Go (Golang)", desc: "Primary language for high-performance backend systems" },
                    { name: "Fiber v3", desc: "Fast Go web framework" },
                    { name: "Node.js", desc: "Runtime for scalable microservices" },
                    { name: "Express", desc: "Minimalist Node.js web framework" },
                    { name: "REST API Development", desc: "Designing and building production RESTful services" },
                    { name: "Clean Architecture", desc: "Layered, decoupled, testable code organization" },
                    { name: "Dependency Injection (Wire)", desc: "Compile-time dependency injection for Go" },
                    { name: "Casbin", desc: "Authorization library for access control models" },
                    { name: "Real-time WebSockets", desc: "Bidirectional live synchronization" },
                    { name: "JWT & Refresh Tokens", desc: "Stateless authentication flows" },
                    { name: "RBAC", desc: "Role-Based Access Control permissions" }
                ]
            },
            {
                category: "Databases & Caching",
                items: [
                    { name: "PostgreSQL", desc: "Primary relational database" },
                    { name: "sqlc (Type-safe SQL)", desc: "Compile-time verified SQL queries in Go" },
                    { name: "MongoDB", desc: "Document database for flexible high-volume schemas" },
                    { name: "Aggregation Pipeline", desc: "Complex analytics & transformations in MongoDB" },
                    { name: "Mongoose", desc: "ODM for MongoDB in Node.js" },
                    { name: "Redis", desc: "Cache-aside, rate limiting, and atomic counters" },
                    { name: "Query Optimization", desc: "Index tuning and query performance profiling" },
                    { name: "Denormalization", desc: "Read models optimized for heavy query workloads" },
                    { name: "Migrations", desc: "Version-controlled database schema evolution" }
                ]
            },
            {
                category: "Security",
                items: [
                    { name: "Cloudflare Turnstile", desc: "Smart CAPTCHA-free bot protection" },
                    { name: "OTP & Tiered Rate Limiting", desc: "Exponential backoff & abuse prevention" },
                    { name: "Input Sanitization", desc: "Guarding against injection & malicious payloads" },
                    { name: "Multi-tenant Authorization", desc: "Strict tenant isolation and scope checks" },
                    { name: "Sensitive Data Masking", desc: "Redacting PII and credentials in logs & exports" },
                    { name: "API Security", desc: "CORS, rate limiting, and header protection" }
                ]
            },
            {
                category: "DevOps & Cloud",
                items: [
                    { name: "Kubernetes (GKE)", desc: "Container orchestration in Google Cloud" },
                    { name: "Helm", desc: "Kubernetes package management & templating" },
                    { name: "ArgoCD (GitOps)", desc: "Declarative continuous delivery for Kubernetes" },
                    { name: "HPA & Rightsizing", desc: "Autoscaling tuning and workload resource sizing" },
                    { name: "GitHub Actions CI/CD", desc: "Automated test, lint, build, deploy workflows" },
                    { name: "Docker & Compose", desc: "Containerized environments" },
                    { name: "SOPS", desc: "Encrypted secrets management for GitOps" },
                    { name: "Tailscale SSH", desc: "Secure private mesh networking" },
                    { name: "Swagger / OpenAPI", desc: "Self-documenting API contracts" },
                    { name: "Cloudflare R2 / MinIO", desc: "S3-compatible object storage" }
                ]
            },
            {
                category: "Practices & Testing",
                items: [
                    { name: "Feature Flags (Unleash)", desc: "Safe, dark launches and progressive rollouts" },
                    { name: "Trunk-based Release", desc: "Short-lived branches and cherry-pick promotions" },
                    { name: "Testcontainers", desc: "Spinning real DBs in integration tests" },
                    { name: "mockgen & pgxmock", desc: "Unit testing mocks for Go business logic" },
                    { name: "Structured Logging (slog)", desc: "JSON structured logs with trace IDs" },
                    { name: "Sentry Observability", desc: "Error tracking, tracing, and panic recovery" },
                    { name: "Data Migration Scripts", desc: "Resumable batch backfills over large datasets" }
                ]
            },
            {
                category: "Frontend",
                items: [
                    { name: "React 19", desc: "Modern UI library with hooks" },
                    { name: "TanStack Router & Query", desc: "Type-safe routing and server state caching" },
                    { name: "TypeScript", desc: "Strongly typed JavaScript" },
                    { name: "Tailwind CSS 4", desc: "Utility-first modern styling" },
                    { name: "SvelteKit", desc: "Full-stack reactive web framework" },
                    { name: "Flutter", desc: "Cross-platform mobile apps" }
                ]
            }
        ],
        experience: [
            {
                role: "Associate Backend Engineer",
                period: "June 2026 - November 2026",
                company: "Dealls – Jobs, CV & Mentoring — Yogyakarta, Indonesia",
                points: [
                    "Delivered backend features across distributed microservices powering the job portal, ATS, and HRIS platforms, owning work end-to-end from API design to **Helm/ArgoCD** rollout.",
                    "Hardened authentication against bot abuse by rolling out **Cloudflare Turnstile** token verification across multiple auth services without breaking existing clients.",
                    "Rebuilt the **OTP verification system** with cryptographically secure generation, tiered rate limiting with exponential backoff, **Redis** atomic counters, WhatsApp phone verification, and **Unleash** feature flags.",
                    "Reduced attendance query load on the HRIS product by designing a **denormalized read model** with paginated backfill, periodic reconciliation, and feature-flagged reads.",
                    "Built a document management module (list, stats, download, soft-delete) on **MongoDB aggregation pipelines** with pagination, audit logging, and scope-based authorization.",
                    "Stabilized **Google Gemini-powered CV analysis** service by decoupling model configuration, adding request timeouts and resilient response parsing, and building an evaluation harness with diverse fixtures.",
                    "Wrote unit and integration tests using **Testcontainers**, **mockgen**, and seed fixtures under strict **golangci-lint** quality gates."
                ]
            },
            {
                role: "Mobile Flutter Developer Intern",
                period: "February 2024 - May 2024",
                company: "PT. Solusi Digital Handal — Yogyakarta",
                points: [
                    "Converted **20+ Figma UI designs** into responsive Flutter widgets across diverse device form factors.",
                    "Integrated multiple REST APIs for real-time data retrieval and implemented **Bloc state management** for maintainable code structure."
                ]
            }
        ],
        education: {
            degree: "Bachelor's Degree in Informatics (Fully Online / Distance Learning)",
            period: "March 2023 - Present",
            school: "Universitas Siber Muhammadiyah — Yogyakarta"
        }
    };

    const [activeSkillGroup, setActiveSkillGroup] = useState(aboutData.skills[0].category);
    const [isResumeMenuOpen, setIsResumeMenuOpen] = useState(false);
    const resumeMenuRef = useRef(null);
    const resumeMenuButtonRef = useRef(null);
    const resumeMenuItemRef = useRef(null);

    const focusResumeMenuItem = () => {
        requestAnimationFrame(() => resumeMenuItemRef.current?.focus());
    };

    useEffect(() => {
        if (!isResumeMenuOpen) return undefined;

        const handlePointerDown = (event) => {
            if (!resumeMenuRef.current?.contains(event.target)) {
                setIsResumeMenuOpen(false);
            }
        };
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsResumeMenuOpen(false);
                resumeMenuButtonRef.current?.focus();
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isResumeMenuOpen]);

    const handleResumeMenuClick = (event) => {
        const willOpen = !isResumeMenuOpen;
        setIsResumeMenuOpen(willOpen);
        if (willOpen && event.detail === 0) {
            focusResumeMenuItem();
        }
    };

    const handleResumeMenuButtonKeyDown = (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setIsResumeMenuOpen(true);
            focusResumeMenuItem();
        } else if (event.key === 'Escape' && isResumeMenuOpen) {
            event.preventDefault();
            setIsResumeMenuOpen(false);
        }
    };

    const handleResumeMenuKeyDown = (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            setIsResumeMenuOpen(false);
            resumeMenuButtonRef.current?.focus();
        } else if (event.key === 'Tab') {
            setIsResumeMenuOpen(false);
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
            event.preventDefault();
            resumeMenuItemRef.current?.focus();
        }
    };

    return (
        <div className="space-y-[var(--density-stack)]">
            <div className="flex flex-wrap justify-between items-center gap-[var(--density-space-3)] mb-[var(--density-space-4)]">
                <h2 className="text-[length:var(--density-text-h2)] font-bold text-foreground">About Me</h2>
                <div ref={resumeMenuRef} className="relative z-30 inline-flex items-stretch">
                    <Button
                        asChild
                        size="sm"
                        className="gap-2 rounded-r-none"
                    >
                        <a href={resumeDownloadUrl} download={resumeFilename}>
                            <Download className="w-4 h-4" /> Download Resume
                        </a>
                    </Button>
                    <Button
                        ref={resumeMenuButtonRef}
                        type="button"
                        size="sm"
                        id="resume-options-button"
                        aria-label="More resume options"
                        aria-haspopup="menu"
                        aria-expanded={isResumeMenuOpen}
                        aria-controls="resume-options-menu"
                        onClick={handleResumeMenuClick}
                        onKeyDown={handleResumeMenuButtonKeyDown}
                        className="rounded-l-none border-l border-primary-foreground/25 px-2"
                    >
                        <ChevronDown
                            className={`w-4 h-4 transition-transform duration-150 ${isResumeMenuOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                        />
                    </Button>
                    {isResumeMenuOpen && (
                        <div
                            id="resume-options-menu"
                            role="menu"
                            aria-labelledby="resume-options-button"
                            onKeyDown={handleResumeMenuKeyDown}
                            className="absolute right-0 top-full z-50 mt-1.5 w-max min-w-[11.5rem] max-w-[calc(100vw-2rem)] rounded-md border border-border/60 bg-popover p-1 text-popover-foreground shadow-lg"
                        >
                            <a
                                ref={resumeMenuItemRef}
                                role="menuitem"
                                tabIndex={-1}
                                href={resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsResumeMenuOpen(false)}
                                className="flex w-full items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-secondary focus:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <Eye className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                                View in browser
                            </a>
                        </div>
                    )}
                </div>
            </div>

            {/* Notion-style Callout containing summary */}
            <div className="bg-secondary/50 dark:bg-secondary/20 rounded-[4px] p-[var(--density-card-pad)] flex items-start gap-[var(--density-space-3)] border border-border/50">
                <div className="mt-0.5 text-lg"><Info className="w-5 h-5 text-muted-foreground" /></div>
                <p
                    className="text-foreground/90 leading-relaxed text-[length:var(--density-text-body)]"
                    dangerouslySetInnerHTML={{ __html: aboutData.summary.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>') }}
                />
            </div>

            {/* Notion Tabs for Skills */}
            <div className="pt-[var(--density-space-6)]" id="skills">
                <h3 className="text-[length:var(--density-text-h3)] font-semibold mb-[var(--density-space-4)] text-foreground">Skills</h3>

                {/* Category Tabs: icon-only inactive + expanding active label on mobile, full labels on sm+ */}
                <div
                    role="tablist"
                    aria-label="Skill categories"
                    className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1 sm:gap-[var(--density-space-1-5)] mb-[var(--density-space-4)] pb-2 border-b border-border/40"
                >
                    {aboutData.skills.map((skillGroup) => {
                        const isActive = activeSkillGroup === skillGroup.category;
                        const IconComponent = categoryIcons[skillGroup.category] || Server;
                        return (
                            <button
                                key={skillGroup.category}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-label={skillGroup.category}
                                title={skillGroup.category}
                                onClick={() => setActiveSkillGroup(skillGroup.category)}
                                className={`inline-flex flex-shrink-0 items-center justify-center px-2 sm:px-3 py-1.5 text-[length:var(--density-text-copy)] whitespace-nowrap rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isActive
                                        ? 'bg-foreground text-background font-medium shadow-sm'
                                        : 'text-muted-foreground hover:bg-secondary/80 hover:text-foreground border border-transparent'
                                    }`}
                            >
                                <IconComponent
                                    aria-hidden="true"
                                    className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-background' : 'text-muted-foreground'}`}
                                />
                                <span
                                    className={`grid transition-[grid-template-columns,opacity] duration-200 ease-out motion-reduce:transition-none sm:grid-cols-[1fr] sm:opacity-100 ${isActive
                                            ? 'grid-cols-[1fr] opacity-100'
                                            : 'grid-cols-[0fr] opacity-0'
                                        }`}
                                >
                                    <span className="overflow-hidden whitespace-nowrap">
                                        <span className="pl-1.5">{skillGroup.category}</span>
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Tab Content */}
                <div className="bg-secondary/20 rounded-md p-[var(--density-card-pad-lg)] border border-border/40 min-h-[var(--density-skills-min-h)] shadow-sm">
                    <div className="flex flex-wrap gap-[var(--density-space-2-5)]">
                        {aboutData.skills.find(g => g.category === activeSkillGroup)?.items.map(skill => (
                            <SkillBadge key={skill.name} name={skill.name} desc={skill.desc} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Experience Section */}
            <div className="pt-[var(--density-space-6)]">
                <div className="flex items-center gap-[var(--density-space-2)] mb-[var(--density-space-6)]">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    <h3 className="text-[length:var(--density-text-h3-sm)] font-semibold text-foreground">Experience</h3>
                </div>

                <div className="relative pl-6 sm:pl-8 border-l-2 border-border/60 ml-3 sm:ml-4 space-y-[var(--density-space-10)]">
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
                                        <h4 className="font-semibold text-[length:var(--density-text-role)] sm:text-[length:var(--density-text-role-sm)] text-foreground leading-snug">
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
                                <ul className="list-disc list-outside ml-4 space-y-[var(--density-space-2)] text-[length:var(--density-text-body-sm)] text-foreground/85 leading-relaxed">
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

            {/* Education Section */}
            <div className="pt-[var(--density-space-8)]">
                <div className="flex items-center gap-[var(--density-space-2)] mb-[var(--density-space-6)]">
                    <GraduationCap className="w-4 h-4 text-muted-foreground" />
                    <h3 className="text-[length:var(--density-text-h3-sm)] font-semibold text-foreground">Education</h3>
                </div>

                <div className="relative pl-6 sm:pl-8 border-l-2 border-border/60 ml-3 sm:ml-4">
                    <div className="relative group">
                        {/* Academic Node */}
                        <div className="absolute -left-[31px] sm:-left-[39px] top-1 flex items-center justify-center">
                            <span className="h-3 w-3 rounded-full bg-muted-foreground/40 border-2 border-background group-hover:bg-foreground/70 transition-colors"></span>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-2.5 flex-wrap">
                                <h4 className="font-semibold text-[length:var(--density-text-role)] sm:text-[length:var(--density-text-role-sm)] text-foreground">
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
        </div>
    );
};
export default About;