import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { LayoutGrid, Table, ExternalLink, Github, Store, Layers, FileCode } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "POS Kasir \\- Serverless Point of Sales System | Personal Project",
            date: "June 2025 - Present",
            category: "TypeScript",
            iconType: "store",
            summary: "Serverless POS platform on Cloudflare Edge (Workers, D1, KV, R2, Durable Objects) with Better Auth RBAC, Midtrans QRIS payments, and real-time multi-cashier sync.",
            stack: [
                "Cloudflare Workers (Hono)",
                "React 19",
                "D1",
                "KV",
                "R2",
                "Durable Objects",
                "Better Auth"
            ],
            architecture: {
                name: "Cloudflare Edge + Durable Objects + D1/KV/R2",
                description: "Client SPA on Cloudflare Pages communicates with a Hono API running on Cloudflare Workers. Real-time multi-cashier order synchronization is handled by Cloudflare Durable Objects (OrderSyncDO), backed by D1, KV, and R2 storage.",
                mermaid: `graph LR
    subgraph Client ["Client Layer"]
        A["Cashier SPA (React 19)"]
        B["Thermal Printer (ESC/POS)"]
    end

    subgraph Edge ["Cloudflare Edge"]
        C["Workers (Hono API)"]
        D["Durable Objects (OrderSyncDO)"]
        E["Better Auth RBAC"]
    end

    subgraph Data ["Storage Layer"]
        F[("Cloudflare D1")]
        G[("KV & R2")]
    end

    A -->|"HTTP Requests"| C
    A <-->|"Real-time Sync"| D
    A -->|"Network / Web Bluetooth"| B
    C --> E
    E --> F
    E --> G
`,
                steps: [
                    "React 19 SPA & ESC/POS Printer",
                    "Cloudflare Workers (Hono) + Better Auth",
                    "Durable Objects (OrderSyncDO) Sync",
                    "Cloudflare D1, KV & R2 Storage"
                ]
            },
            description: [
                "Architected a serverless POS platform on **Cloudflare Edge** (**Workers, D1, KV, R2, Pages**) with **Better Auth RBAC**, multi-variant inventory management, shift reconciliation, and **Midtrans QRIS** payments.",
                "Implemented **real-time multi-cashier order synchronization** via **Cloudflare Durable Objects (OrderSyncDO)** and **ESC/POS thermal receipt printing** over network and Web Bluetooth."
            ],
            githubUrl: "https://github.com/agpprastyo/POS-kasir",
            demoUrl: "https://kasir.agprastyo.com",
            links: "POS Kasir \\- Serverless Point of Sales System | Personal Project | [Source Code](https://github.com/agpprastyo/POS-kasir) | [Live Demo](https://kasir.agprastyo.com)"
        },
        {
            title: "Kinetiq \\- Open-Source Event Telemetry & Product Analytics Engine",
            date: "2026 - Present",
            category: "Go",
            iconType: "layers",
            summary: "High-throughput event ingestion and telemetry platform in Go (Fiber) with non-blocking Redis Streams queueing, PostgreSQL/TimescaleDB storage, and a multi-tenant SvelteKit 5 analytics dashboard.",
            stack: [
                "Go (Fiber)",
                "PostgreSQL/TimescaleDB",
                "Redis Streams",
                "SvelteKit 5",
                "Better Auth",
                "Docker"
            ],
            architecture: {
                name: "Go Fiber Ingestion + Redis Streams + TimescaleDB",
                description: "High-throughput Go (Fiber) ingestion API pushes telemetry events into non-blocking Redis Streams. Batch consumer workers write time-series data to PostgreSQL/TimescaleDB, powering a multi-tenant SvelteKit 5 analytics dashboard.",
                mermaid: `graph LR
    subgraph Ingestion ["Client & Ingestion"]
        SDK["Client SDK / Webhooks"]
    end

    subgraph API ["Go (Fiber) Engine"]
        F["Fiber Ingestion API"]
        Q[("Redis Streams")]
        W["Batch Consumer Workers"]
    end

    subgraph Storage ["Time-Series & Dashboard"]
        DB[("PostgreSQL / TimescaleDB")]
        UI["SvelteKit 5 Dashboard"]
    end

    SDK -->|"Events (API Key)"| F
    F -->|"Non-blocking XADD"| Q
    Q -->|"Batch Consume"| W
    W -->|"Time-Series Write"| DB
    UI -->|"Funnels & Retention"| DB
`,
                steps: [
                    "Event Ingestion (Go Fiber)",
                    "Non-blocking Redis Streams Queue",
                    "Batch Consumer Workers",
                    "PostgreSQL / TimescaleDB Storage",
                    "Multi-tenant SvelteKit 5 Dashboard"
                ]
            },
            description: [
                "Built a high-throughput event ingestion and telemetry platform in **Go (Fiber)** backed by non-blocking **Redis Streams** queueing and batch consumer workers writing to **PostgreSQL/TimescaleDB**.",
                "Engineered a multi-tenant **SvelteKit 5** analytics dashboard with conversion funnels, retention tracking, project-scoped API keys, **RBAC**, and **HMAC-signed webhooks** with circuit-breaker retries."
            ],
            githubUrl: "https://github.com/agpprastyo/kinetiq",
            demoUrl: null,
            links: "Kinetiq \\- Open-Source Event Telemetry & Product Analytics Engine | [Source Code](https://github.com/agpprastyo/kinetiq)"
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
