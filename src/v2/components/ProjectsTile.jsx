import { useState } from "react";
import { BentoCard } from "./BentoCard";
import { Store, Layers, ExternalLink, Github, ChevronRight } from "lucide-react";

const projects = [
    {
        id: "pos-kasir",
        title: "POS Kasir",
        subtitle: "Full Stack Point of Sales",
        category: "Go",
        accent: "blue",
        icon: Store,
        date: "Jun 2025 - Present",
        summary: "Production-grade Point of Sales with real-time WebSocket sync, Redis cache-aside analytics, and single-port Go binary deployment.",
        stack: ["Go (Fiber v3)", "React 19", "PostgreSQL (sqlc)", "Redis", "WebSocket", "Docker"],
        github: "https://github.com/agpprastyo/POS-kasir",
        demo: "https://pos-kasir.agprastyo.com"
    },
    {
        id: "kirimkarya",
        title: "KirimKarya",
        subtitle: "Photo Delivery & Client Proofing",
        category: "TypeScript",
        accent: "purple",
        icon: Layers,
        date: "Mar 2026 - Present",
        summary: "High-performance backend for image proofing with asynchronous BullMQ/Redis worker pipelines and automated S3 storage lifecycle jobs.",
        stack: ["Bun", "TypeScript", "Hono", "PostgreSQL (Drizzle)", "BullMQ", "S3"],
        github: "https://github.com/agpprastyo/KirimKarya",
        demo: null
    }
];

export const ProjectsTile = () => {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const active = projects[selectedIdx];
    const Icon = active.icon;

    return (
        <BentoCard 
            id="projects" 
            title="Production Projects" 
            badge={`${selectedIdx + 1} of ${projects.length}`}
            accent={active.accent}
            action={
                <div className="flex items-center gap-1">
                    {projects.map((p, idx) => (
                        <button
                            key={p.id}
                            onClick={() => setSelectedIdx(idx)}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                                selectedIdx === idx
                                    ? "bg-white/20 text-white font-semibold"
                                    : "text-muted-foreground/60 hover:text-white"
                            }`}
                        >
                            {p.title}
                        </button>
                    ))}
                </div>
            }
        >
            <div className="flex flex-col h-full justify-between gap-3">
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white">
                                <Icon className="w-5 h-5 text-sky-400" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-base leading-tight">
                                    {active.title}
                                </h3>
                                <p className="text-xs text-muted-foreground font-mono">
                                    {active.subtitle} • {active.date}
                                </p>
                            </div>
                        </div>

                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">
                            {active.category}
                        </span>
                    </div>

                    <p className="text-xs text-slate-300/90 mt-3 leading-relaxed">
                        {active.summary}
                    </p>

                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                        {active.stack.map(tag => (
                            <span 
                                key={tag} 
                                className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] font-mono text-slate-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer Links */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div className="flex items-center gap-2">
                        {active.github && (
                            <a
                                href={active.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-mono border border-white/10 transition-colors"
                            >
                                <Github className="w-3.5 h-3.5" />
                                <span>Source</span>
                            </a>
                        )}
                        {active.demo && (
                            <a
                                href={active.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-xs font-mono border border-sky-500/30 transition-colors"
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Live Demo</span>
                            </a>
                        )}
                    </div>

                    <button
                        onClick={() => setSelectedIdx((selectedIdx + 1) % projects.length)}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-white transition-colors"
                    >
                        <span>Next Project</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </BentoCard>
    );
};
