import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { LayoutGrid, Table, ExternalLink, Github, Store, Layers, FileCode } from 'lucide-react';

const Projects = () => {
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
            architecture: {
                name: "Single-Port Binary + Cache-Aside + WebSocket Hub",
                description: "Client traffic connects to an all-in-one Go Fiber binary that serves the React SPA statically and routes API endpoints. Real-time updates broadcast over a centralized WebSocket hub, while heavy query analytics bypass DB via Redis caching.",
                mermaid: `graph LR
    subgraph Client ["Client Layer"]
        A["Cashier SPA"]
        B["POS Terminal"]
    end

    subgraph Server ["Go Fiber v3 Service"]
        C["API Gateway & Static Serve"]
        D["WS Hub Manager"]
        E["RBAC Middleware"]
    end

    subgraph Data ["Data & Cache Layer"]
        F[("Redis Cache")]
        G[("PostgreSQL (sqlc)")]
    end

    A -->|"HTTP Requests"| C
    B <-->|"Live Bidirectional Sync"| D
    C --> E
    E -->|"Check Cache"| F
    E -->|"Verified Queries"| G
`,
                steps: [
                    "Client SPA / POS Terminal",
                    "Go Fiber v3 Gateway & Middleware",
                    "Redis Cache-Aside Layer",
                    "PostgreSQL (sqlc verified)",
                    "Real-time WebSocket Hub"
                ]
            },
            description: [
                "Engineered a production-ready POS system with a focus on real-time state synchronization, high-performance analytics, and observability.",
                "Implemented **Real-time Synchronization** using a global WebSocket Hub to broadcast order updates and shift status across multiple cashier instances.",
                "Optimized **Analytics Dashboard** performance by implementing **Redis cache-aside logic** for complex sales and product performance reports.",
                "Enhanced system reliability with **Observability** upgrades, including log/slog structured logging and **Sentry SDK** for request-scoped error tracking and panic recovery.",
                "Designed a secure **RBAC system** integrated into both Backend middleware and Frontend UI components (shadcn/ui), ensuring granular permission-based access.",
                "Designed a **Single-Port Deployment** strategy where a high-performance Go binary serves both the REST API and the React SPA, simplifying infrastructure.",
                "Developed an **Automated Maintenance Pipeline** featuring a daily cron-based database reset (Wipe & Re-seed) to ensure demo environment consistency.",
                "Established a robust **CI/CD workflow** via GitHub Actions, including automated builds, Docker image versioning (v1.4.0+), and Tailscale-secured deployments.",
                "Maintained **unit tests for core business logic** (Orders & Auth) using mockgen and pgxmock to ensure system stability during architectural migrations."
            ],
            githubUrl: "https://github.com/agpprastyo/POS-kasir",
            demoUrl: "https://pos-kasir.agprastyo.com",
            links: "POS Kasir \\- Full Stack Point of Sales | Personal Project | [Source Code](https://github.com/agpprastyo/POS-kasir) | [Live Demo](https://pos-kasir.agprastyo.com)"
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
            architecture: {
                name: "Asynchronous Worker Pipeline + S3 Lifecycle Engine",
                description: "Decoupled monorepo with high-throughput Hono API. High-resolution raw image ingestion queues background processing jobs into BullMQ/Redis for off-thread watermarking, thumbnail compression, and scheduled asset expiration via cron.",
                mermaid: `graph LR
    subgraph Frontend ["Client & Ingestion"]
        U["Photographer / Client"]
    end

    subgraph API ["Bun + Hono API"]
        H["Hono Gateway"]
        Auth["Better Auth & Zod"]
    end

    subgraph Async ["Background Pipeline"]
        Q[("BullMQ on Redis")]
        W["Image Processing Workers"]
    end

    subgraph Storage ["Persistent Layer"]
        S3[("S3 Object Storage")]
        DB[("PostgreSQL (Drizzle)")]
    end

    U -->|"Upload & Proofing"| H
    H --> Auth
    Auth -->|"Push Job"| Q
    Q -->|"Process Job"| W
    W -->|"Store Assets"| S3
    W -->|"Update Record"| DB
`,
                steps: [
                    "Client Upload Request",
                    "Hono API Validation & Session",
                    "BullMQ & Redis Queue",
                    "Background Image Workers",
                    "S3 Object Storage & DB Sync"
                ]
            },
            description: [
                "Engineered a high-performance backend architecture designed to support image delivery, background processing, and scalable file storage.",
                "Designed a **monorepo architecture** separating API services, frontend applications, and background worker services.",
                "Built an **asynchronous image processing pipeline** using Redis and BullMQ to handle heavy tasks such as watermarking and thumbnail generation.",
                "Implemented **background workers** to offload CPU-intensive image processing and maintain fast API response times.",
                "Integrated **S3-compatible object storage** for scalable image uploads and file management.",
                "Developed automated **cron-based lifecycle jobs** to remove expired gallery assets from storage and database.",
                "Secured API endpoints using **Better Auth session management, RBAC authorization, and strict request validation using Zod**."
            ],
            githubUrl: "https://github.com/agpprastyo/KirimKarya",
            demoUrl: null,
            links: "KirimKarya \\- Photo Delivery & Client Proofing Platform | [Source Code](https://github.com/agpprastyo/KirimKarya)"
        }
    ];

    const categories = ['All', ...new Set(projects.map(p => p.category))];
    const [activeFilter, setActiveFilter] = useState('All');
    const [viewMode, setViewMode] = useState('gallery'); // 'gallery' | 'database'

    const filtered = activeFilter === 'All' 
        ? projects 
        : projects.filter(p => p.category === activeFilter);

    return (
        <div className="space-y-6 pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="text-3xl font-bold text-foreground">Projects</h2>

                {/* View Switcher: Gallery vs Table Database (Notion Style) */}
                <div className="flex items-center gap-1 p-0.5 rounded-lg border border-border/60 bg-secondary/40 self-start sm:self-auto text-xs font-medium">
                    <button
                        onClick={() => setViewMode('gallery')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors ${
                            viewMode === 'gallery'
                                ? 'bg-background text-foreground shadow-xs font-semibold'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                        title="Gallery View"
                    >
                        <LayoutGrid className="w-3.5 h-3.5" />
                        <span>Gallery</span>
                    </button>
                    <button
                        onClick={() => setViewMode('database')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors ${
                            viewMode === 'database'
                                ? 'bg-background text-foreground shadow-xs font-semibold'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                        title="Database / Table View"
                    >
                        <Table className="w-3.5 h-3.5" />
                        <span>Database</span>
                    </button>
                </div>
            </div>
            
            {/* Notion Database View Category Tabs */}
            <div className="flex items-center gap-1 border-b border-border/50 pb-1">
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

            {/* View Render */}
            {viewMode === 'gallery' ? (
                /* Notion Gallery Grid View */
                <div className="grid grid-cols-1 gap-4">
                    {filtered.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            ) : (
                /* Notion Table / Database View */
                <div className="rounded-lg border border-border/60 bg-background overflow-x-auto shadow-sm">
                    <table className="w-full text-left text-xs font-mono border-collapse min-w-[650px]">
                        <thead>
                            <tr className="border-b border-border/60 bg-secondary/30 text-muted-foreground">
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans">Project Name</th>
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans">Category</th>
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans">Key Architecture</th>
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans">Stack</th>
                                <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px] font-sans text-right">Links</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/40 text-foreground">
                            {filtered.map((proj, idx) => {
                                const Icon = proj.iconType === "store" ? Store : proj.iconType === "layers" ? Layers : FileCode;
                                return (
                                    <tr key={idx} className="hover:bg-secondary/30 transition-colors">
                                        <td className="py-3 px-4 font-sans font-medium text-sm flex items-center gap-2">
                                            <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                                            <span>{proj.title.split('\\-')[0]}</span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="px-2 py-0.5 rounded bg-secondary text-foreground text-[11px]">
                                                {proj.category}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-muted-foreground font-sans text-xs max-w-xs truncate" title={proj.architecture?.name}>
                                            {proj.architecture?.name || "-"}
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                                                {proj.stack.slice(0, 3).map((s) => (
                                                    <span key={s} className="px-1.5 py-0.5 rounded bg-muted/60 text-[10px] text-muted-foreground">
                                                        {s}
                                                    </span>
                                                ))}
                                                {proj.stack.length > 3 && (
                                                    <span className="text-[10px] text-muted-foreground self-center">+{proj.stack.length - 3}</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                {proj.githubUrl && (
                                                    <a
                                                        href={proj.githubUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="p-1 hover:bg-secondary rounded text-muted-foreground hover:text-foreground"
                                                        title="GitHub"
                                                    >
                                                        <Github className="w-3.5 h-3.5" />
                                                    </a>
                                                )}
                                                {proj.demoUrl && (
                                                    <a
                                                        href={proj.demoUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="p-1 hover:bg-secondary rounded text-muted-foreground hover:text-foreground"
                                                        title="Live Demo"
                                                    >
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                    </a>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};
export default Projects;
