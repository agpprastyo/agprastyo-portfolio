import { useState } from "react";
import { BentoCard } from "./BentoCard";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { PROJECTS } from "../../data/projects";

const DISPLAY_OVERRIDES = {
    lokakas: { title: "LOKAKAS", badge: "CLOUDFLARE // HONO" },
    kinetiq: { title: "KINETIQ", badge: "GO // FIBER" }
};

const projects = PROJECTS.map((project) => ({
    id: project.id,
    title: DISPLAY_OVERRIDES[project.id]?.title ?? project.name.toUpperCase(),
    badge: DISPLAY_OVERRIDES[project.id]?.badge ?? project.badge.toUpperCase(),
    accent: project.accent,
    tagColor: project.tagColor,
    summary: project.summary,
    highlights: project.highlights,
    stack: project.stack,
    github: project.githubUrl,
    demo: project.demoUrl,
    demoLabel: project.demoLabel || "Live Demo"
}));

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
                                <span>{active.demoLabel.toUpperCase()}</span>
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
