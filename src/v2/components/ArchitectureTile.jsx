import { Suspense, lazy, useState } from "react";
import { BentoCard } from "./BentoCard";
import { PROJECTS } from "../../data/projects";

const MermaidDiagram = lazy(() => import("../../components/MermaidDiagram"));

export const ArchitectureTile = () => {
    const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
    const active = PROJECTS.find((project) => project.id === selectedId) || PROJECTS[0];
    const architecture = active.architecture;

    return (
        <BentoCard
            title="SYSTEM_ARCHITECTURE // 05"
            badge="DATAFLOW"
            headerColor="bg-[#38bdf8]" // Cyber Cyan/Blue
            headerTextColor="text-black"
            badgeColor="bg-black text-[#38bdf8]"
            borderColor="border-[#27272a]"
            cardBg="bg-[#121216]"
            action={
                <div className="flex flex-wrap items-center gap-1 font-mono">
                    {PROJECTS.map((project) => (
                        <button
                            key={project.id}
                            onClick={() => setSelectedId(project.id)}
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase transition-all ${
                                selectedId === project.id
                                    ? "bg-black text-white shadow-[1px_1px_0px_0px_#ffffff]"
                                    : "bg-black/20 text-black hover:bg-black/40"
                            }`}
                        >
                            {project.name}
                        </button>
                    ))}
                </div>
            }
        >
            <div className="flex flex-col gap-2.5 font-mono min-w-0">
                <div className="min-w-0">
                    <div className="text-[10px] uppercase font-bold text-zinc-400 mb-1 flex flex-wrap items-center justify-between gap-1">
                        <span>FLOW: <span className="text-[#38bdf8]">{architecture.name}</span></span>
                        <span className="text-zinc-600">{"// MERMAID SVG · PAN ↔"}</span>
                    </div>
                    <p className="text-[10px] font-sans leading-relaxed text-zinc-400 break-words">
                        {architecture.description}
                    </p>
                </div>

                <div className="flex min-h-[190px] min-w-0 items-center justify-center border border-zinc-800 bg-black/60 p-2 shadow-inner">
                    <Suspense fallback={<div className="text-xs text-zinc-500 font-mono">Loading diagram...</div>}>
                        <MermaidDiagram chart={architecture.mermaid} />
                    </Suspense>
                </div>

                <div className="flex flex-col gap-1">
                    <div className="text-[9px] uppercase font-bold tracking-wider text-zinc-500">
                        Data &amp; request lifecycle
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {architecture.steps.map((step, idx) => (
                            <span
                                key={idx}
                                className="inline-flex max-w-full items-center gap-1 border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[9px] leading-snug text-zinc-300"
                            >
                                <span className="font-bold text-[#38bdf8]">{idx + 1}</span>
                                <span className="break-words">{step}</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </BentoCard>
    );
};
