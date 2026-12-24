import { useState } from "react";
import { BentoCard } from "./BentoCard";
import { ExternalLink, Github, ArrowRight, Info, Camera, FileText } from "lucide-react";
import { PROJECTS } from "../../data/projects";
import ScreenshotGallery from "../../components/ScreenshotGallery";
import ProjectCaseStudy from "../../components/ProjectCaseStudy";

const TABS = [
    { id: "overview", label: "Overview", icon: Info },
    { id: "screenshots", label: "Shots", icon: Camera },
    { id: "caseStudy", label: "Case Study", icon: FileText }
];

export const ProjectsTile = () => {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [activeTab, setActiveTab] = useState("overview");
    const active = PROJECTS[selectedIdx];

    return (
        <BentoCard
            title="FEATURED_SHIPS // 02"
            badge={`${selectedIdx + 1}/${PROJECTS.length}`}
            headerColor={active.accent}
            headerTextColor="text-black"
            badgeColor="bg-black text-white"
            borderColor="border-[#27272a]"
            cardBg="bg-[#141417]"
            action={
                <div className="flex flex-wrap items-center gap-1 font-mono">
                    {PROJECTS.map((project, idx) => (
                        <button
                            key={project.id}
                            onClick={() => setSelectedIdx(idx)}
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase transition-all ${
                                selectedIdx === idx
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
            <div className="flex flex-col h-full justify-between gap-2.5 font-mono min-w-0">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                        <h2 className="text-xl font-black text-white tracking-tight uppercase">
                            {active.name}
                        </h2>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 border ${active.tagColor} uppercase`}>
                            {active.badge}
                        </span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-sans mb-2 break-words">
                        {active.summary}
                    </p>

                    {/* Tile Tabs */}
                    <div className="mb-2 flex flex-wrap items-center gap-1 border-b border-zinc-800 pb-1.5">
                        {TABS.map((tab) => {
                            const TabIcon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`inline-flex items-center gap-1 border px-1.5 py-1 text-[10px] font-bold uppercase transition-colors ${
                                        isActive
                                            ? "border-[#a3e635] bg-[#a3e635] text-black"
                                            : "border-zinc-700 bg-black text-zinc-400 hover:text-white"
                                    }`}
                                >
                                    <TabIcon className="h-3 w-3" />
                                    <span>{tab.label}</span>
                                    {tab.id === "screenshots" && (
                                        <span className="opacity-70">({active.screenshots.length})</span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {activeTab === "overview" && (
                        <div className="min-w-0">
                            <div className="space-y-1 my-2 p-2 bg-black/40 border border-zinc-800 text-[11px] text-zinc-300">
                                {active.highlights.map((highlight, i) => (
                                    <div key={i} className="flex items-start gap-1.5">
                                        <span className="text-[#a3e635] font-bold select-none flex-shrink-0">&gt;</span>
                                        <span className="min-w-0 break-words leading-snug">{highlight}</span>
                                    </div>
                                ))}
                            </div>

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
                    )}

                    {activeTab === "screenshots" && (
                        <div className="min-w-0 py-1">
                            <ScreenshotGallery
                                screenshots={active.screenshots}
                                note={active.screenshotNote}
                                theme="dark"
                                layout="single"
                            />
                        </div>
                    )}

                    {activeTab === "caseStudy" && (
                        <div className="min-w-0 py-1">
                            <ProjectCaseStudy caseStudy={active.caseStudy} theme="dark" />
                        </div>
                    )}
                </div>

                {/* Footer Action Links */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                        {active.githubUrl && (
                            <a
                                href={active.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-900 hover:bg-white hover:text-black text-white border border-zinc-700 font-bold uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            >
                                <Github className="w-3 h-3" />
                                <span>CODE</span>
                            </a>
                        )}
                        {active.demoUrl && (
                            <a
                                href={active.demoUrl}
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
                        onClick={() => setSelectedIdx((selectedIdx + 1) % PROJECTS.length)}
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
