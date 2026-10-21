import { useState } from "react";
import { BentoCard } from "./BentoCard";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

const projects = [
    {
        id: "pos-kasir",
        title: "POS KASIR",
        badge: "GO // FIBER V3",
        accent: "bg-[#38bdf8]", // Sky Blue
        tagColor: "border-[#38bdf8] text-[#38bdf8]",
        summary: "Production-grade Point of Sales with real-time WebSocket sync, Redis cache-aside analytics, and single-port Go binary deployment.",
        highlights: [
            "Single-port Go binary serves both REST API and React SPA",
            "Redis cache-aside layer eliminates heavy DB analytics latency",
            "Global WebSocket Hub for live cashier sync across devices",
            "Type-safe SQL queries verified at compile time with sqlc"
        ],
        stack: ["Go", "Fiber v3", "sqlc", "PostgreSQL", "Redis", "WebSocket", "Docker"],
        github: "https://github.com/agpprastyo/POS-kasir",
        demo: "https://pos-kasir.agprastyo.com"
    },
    {
        id: "kirimkarya",
        title: "KIRIMKARYA",
        badge: "BUN // HONO",
        accent: "bg-[#f43f5e]", // Rose Red
        tagColor: "border-[#f43f5e] text-[#f43f5e]",
        summary: "Photo delivery and client proofing platform featuring asynchronous BullMQ/Redis worker pipelines and automated S3 storage lifecycle jobs.",
        highlights: [
            "Decoupled monorepo: Hono Gateway, SvelteKit client & Workers",
            "Asynchronous BullMQ worker pipeline for watermarking & resizing",
            "Cron-based lifecycle jobs automating S3 asset cleanup",
            "Session auth & role validation using Better Auth and Zod"
        ],
        stack: ["Bun", "TypeScript", "Hono", "PostgreSQL", "BullMQ", "S3 Storage"],
        github: "https://github.com/agpprastyo/KirimKarya",
        demo: null
    }
];

export const ProjectsTile = () => {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const active = projects[selectedIdx];

    return (
        <BentoCard 
            title="FEATURED_SHIPS // 02" 
            badge={`${selectedIdx + 1}/${projects.length}`}
            headerColor={active.accent}
            headerTextColor="text-black"
            badgeColor="bg-black text-white"
            borderColor="border-[#27272a]"
            cardBg="bg-[#141417]"
            action={
                <div className="flex items-center gap-1 font-mono">
                    {projects.map((p, idx) => (
                        <button
                            key={p.id}
                            onClick={() => setSelectedIdx(idx)}
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase transition-all ${
                                selectedIdx === idx
                                    ? "bg-black text-white shadow-[1px_1px_0px_0px_#ffffff]"
                                    : "bg-black/20 text-black hover:bg-black/40"
                            }`}
                        >
                            {p.title}
                        </button>
                    ))}
                </div>
            }
        >
            <div className="flex flex-col h-full justify-between gap-2.5 font-mono">
                <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h2 className="text-xl font-black text-white tracking-tight uppercase">
                            {active.title}
                        </h2>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 border ${active.tagColor} uppercase`}>
                            {active.badge}
                        </span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-sans mb-2">
                        {active.summary}
                    </p>

                    {/* Bullet Highlights */}
                    <div className="space-y-1 my-2 p-2 bg-black/40 border border-zinc-800 text-[11px] text-zinc-300">
                        {active.highlights.slice(0, 3).map((h, i) => (
                            <div key={i} className="flex items-start gap-1.5">
                                <span className="text-[#a3e635] font-bold select-none">&gt;</span>
                                <span className="line-clamp-1">{h}</span>
                            </div>
                        ))}
                    </div>

                    {/* Stack Badges */}
                    <div className="flex flex-wrap gap-1 mt-1">
                        {active.stack.map(tag => (
                            <span 
                                key={tag} 
                                className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-700 text-[10px] text-zinc-300 font-bold"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer Action Links */}
                <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-xs">
                    <div className="flex items-center gap-2">
                        {active.github && (
                            <a
                                href={active.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-900 hover:bg-white hover:text-black text-white border border-zinc-700 font-bold uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            >
                                <Github className="w-3 h-3" />
                                <span>CODE</span>
                            </a>
                        )}
                        {active.demo && (
                            <a
                                href={active.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#38bdf8] text-black font-black border border-black uppercase transition-all shadow-[2px_2px_0px_0px_#ffffff] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
                            >
                                <ExternalLink className="w-3 h-3 stroke-[3]" />
                                <span>LIVE DEMO</span>
                            </a>
                        )}
                    </div>

                    <button
                        onClick={() => setSelectedIdx((selectedIdx + 1) % projects.length)}
                        className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white font-bold uppercase transition-colors"
                    >
                        <span>NEXT SHIP</span>
                        <ArrowRight className="w-3 h-3 text-[#a3e635]" />
                    </button>
                </div>
            </div>
        </BentoCard>
    );
};
