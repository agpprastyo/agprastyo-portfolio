import { useState } from 'react';
import { Badge } from "./ui/badge";
import { Download, Info, Server, Database, ShieldCheck, Cloud, CheckCircle2, Layout, Briefcase, GraduationCap } from 'lucide-react';
import { Button } from "./ui/button";

const categoryIcons = {
    "Backend Development": Server,
    "Databases & Caching": Database,
    "Security": ShieldCheck,
    "DevOps & Cloud": Cloud,
    "Practices & Testing": CheckCircle2,
    "Frontend": Layout,
};

const About = () => {
    const googleDocExportUrl = "/resume.pdf";

    const aboutData = {
        summary: "Backend Engineer specializing in **Go (Golang)** and **Node.js** microservices, with production experience across **18+ services** on a platform serving **10M+ users** and **100,000+ active listings**. Experienced in designing high-performance REST APIs, query optimization under real traffic, and shipping to Kubernetes behind feature flags — consistently focused on authentication security, observability, and test coverage.",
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
                role: "Backend Engineering — Associate",
                period: "June 2026 - Present",
                company: "Dealls – Jobs, CV & Mentoring — Yogyakarta (On-site)",
                points: [
                    "Delivered backend features across **18+ microservices** in a Go and Node.js platform powering the **Dealls job portal & ATS**, **KantorKu HRIS**, and **AI CV Analyzer**, owning work end-to-end from API design to Helm/ArgoCD production rollout.",
                    "Hardened authentication against bot abuse by rolling out **Cloudflare Turnstile** across multiple auth services, and rebuilt the **OTP system** with tiered rate limiting, Redis atomic counters, and **Unleash feature flags**.",
                    "Reduced HRIS attendance query load by designing a **denormalized read model** with paginated backfill, periodic reconciliation, and feature-flagged cutover.",
                    "Executed **production resource rightsizing across 40+ Kubernetes workloads** on GKE, tuning Helm values and autoscaling bounds without service disruption.",
                    "Built the **Export Application document management module** using **MongoDB aggregation pipelines**, with pagination, audit logging, and scope-based access masking.",
                    "Wrote comprehensive **unit and integration tests** (Testcontainers, mockgen, MongoDB seed fixtures) and kept CI green under strict golangci-lint and ESLint gates."
                ]
            },
            {
                role: "Mobile Flutter Developer Intern",
                period: "February 2024 - May 2024",
                company: "PT. Solusi Digital Handal — Yogyakarta",
                points: [
                    "Converted **20+ Figma UI designs** into pixel-perfect Flutter widgets across various screen sizes.",
                    "Integrated multiple REST APIs into mobile applications for real-time data retrieval.",
                    "Implemented **Bloc state management** to improve maintainability and code structure."
                ]
            },
            {
                role: "Staff Photographer",
                period: "July 2021 - March 2026",
                company: "Laris Studio — Sleman, Yogyakarta",
                points: [
                    "Handled client projects from planning to delivery, ensuring high customer satisfaction.",
                    "Managed time and priorities effectively to meet strict deadlines.",
                    "Developed strong discipline, responsibility, and client communication skills."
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

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center group mb-4">
                <h2 className="text-3xl font-bold text-foreground">About Me</h2>
                <a href={googleDocExportUrl} download target="_blank" rel="noreferrer" className="transition-opacity">
                    <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:bg-black/5 dark:hover:bg-white/5 border border-border/40">
                        <Download className="w-4 h-4" /> Download Resume
                    </Button>
                </a>
            </div>

            {/* Notion-style Callout containing summary */}
            <div className="bg-secondary/50 dark:bg-secondary/20 rounded-[4px] p-4 flex items-start gap-3 border border-border/50">
                <div className="mt-0.5 text-lg"><Info className="w-5 h-5 text-muted-foreground" /></div>
                <p
                    className="text-foreground/90 leading-relaxed text-[15px]"
                    dangerouslySetInnerHTML={{ __html: aboutData.summary.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>') }}
                />
            </div>

            {/* Notion Tabs for Skills */}
            <div className="pt-6" id="skills">
                <h3 className="text-2xl font-semibold mb-4 text-foreground">Skills</h3>

                {/* Scrollable Tabs */}
                <div className="flex overflow-x-auto hide-scrollbar gap-1.5 mb-4 pb-2 border-b border-border/40">
                    {aboutData.skills.map((skillGroup) => {
                        const isActive = activeSkillGroup === skillGroup.category;
                        const IconComponent = categoryIcons[skillGroup.category] || Server;
                        return (
                            <button
                                key={skillGroup.category}
                                onClick={() => setActiveSkillGroup(skillGroup.category)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] whitespace-nowrap rounded-md transition-all duration-150 ${isActive
                                        ? 'bg-foreground text-background font-medium shadow-sm'
                                        : 'text-muted-foreground hover:bg-secondary/80 hover:text-foreground border border-transparent'
                                    }`}
                            >
                                <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-background' : 'text-muted-foreground'}`} />
                                <span>{skillGroup.category}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Tab Content */}
                <div className="bg-secondary/20 rounded-md p-5 border border-border/40 min-h-[140px] shadow-sm">
                    <div className="flex flex-wrap gap-2.5">
                        {aboutData.skills.find(g => g.category === activeSkillGroup)?.items.map(skill => (
                            <div key={skill.name} className="group/tip relative">
                                <Badge
                                    variant="outline"
                                    className="font-mono text-xs font-normal rounded-[4px] bg-background border border-border/70 hover:border-foreground/40 shadow-xs px-2.5 py-1.5 text-foreground/85 flex items-center gap-1.5 transition-colors cursor-default"
                                >
                                    {skill.name}
                                </Badge>
                                {/* Tooltip */}
                                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 text-[11px] font-medium text-primary-foreground bg-foreground rounded-md shadow-lg opacity-0 group-hover/tip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                                    {skill.desc}
                                    <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground"></span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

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
        </div>
    );
};
export default About;