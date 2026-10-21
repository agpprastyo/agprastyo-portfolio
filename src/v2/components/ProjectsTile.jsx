import { useState } from "react";
import { BentoCard } from "./BentoCard";
import { Store, Layers, ExternalLink, Github, ChevronRight } from "lucide-react";

const projects = [
    {
        id: "pos-kasir",
        title: "POS Kasir",
        subtitle: "Full Stack Point of Sales",
        category: "Go",
        icon: Store,
        summary: "Production-grade Point of Sales with real-time WebSocket sync, Redis cache-aside analytics, and single-port Go binary deployment.",
        stack: ["Go (Fiber v3)", "React 19", "PostgreSQL (sqlc)", "Redis", "WebSocket Hub", "Docker"],
        github: "https://github.com/agpprastyo/POS-kasir",
        demo: "https://pos-kasir.agprastyo.com"
    },
    {
        id: "kirimkarya",
        title: "KirimKarya",
        subtitle: "Photo Delivery & Client Proofing",
        category: "TypeScript",
        icon: Layers,
        summary: "High-performance backend for image proofing with asynchronous BullMQ/Redis worker pipelines and automated S3 storage lifecycle jobs.",
        stack: ["Bun", "TypeScript", "Hono", "PostgreSQL (Drizzle)", "BullMQ Worker", "S3 Storage"],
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
            title="Projects" 
            badge={`${selectedIdx + 1}/${projects.length}`}
            action={
                <div className="flex items-center gap-1">
                    {projects.map((p, idx) => (
                        <button
                            key={p.id}
                            onClick={() => setSelectedIdx(idx)}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                                selectedIdx === idx
                                    ? "bg-white/10 text-white font-medium"
                                    : "text-slate-500 hover:text-slate-300"
                            }`}
                        >
                            {p.title}
                        </button>
                    ))}
                </div>
            }
        >
            <div className="flex flex-col h-full justify-between gap-2.5">
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06] text-slate-300">
                                <Icon className="w-4 h-4 text-emerald-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-white text-sm leading-tight">
                                    {active.title}
                                </h3>
                                <p className="text-[11px] text-slate-500 font-mono">
                                    {active.subtitle}
                                </p>
                            </div>
                        </div>

                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-slate-400 border border-white/[0.06]">
                            {active.category}
                        </span>
                    </div>

                    <p className="text-xs text-slate-300/80 mt-2.5 leading-relaxed">
                        {active.summary}
                    </p>

                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-1 mt-2.5">
                        {active.stack.map(tag => (
                            <span 
                                key={tag} 
                                className="px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/[0.05] text-[10px] font-mono text-slate-400"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer Links */}
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                    <div className="flex items-center gap-2">
                        {active.github && (
                            <a
                                href={active.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white text-[11px] font-mono border border-white/[0.06] transition-colors"
                            >
                                <Github className="w-3 h-3" />
                                <span>Source</span>
                            </a>
                        )}
                        {active.demo && (
                            <a
                                href={active.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-[11px] font-mono border border-emerald-500/25 transition-colors"
                            >
                                <ExternalLink className="w-3 h-3" />
                                <span>Live Demo</span>
                            </a>
                        )}
                    </div>

                    <button
                        onClick={() => setSelectedIdx((selectedIdx + 1) % projects.length)}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-slate-300 transition-colors"
                    >
                        <span>Switch</span>
                        <ChevronRight className="w-3 h-3" />
                    </button>
                </div>
            </div>
        </BentoCard>
    );
};
