import { Suspense, lazy, useState, useEffect } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Github, FileCode, Store, Layers, X, ArrowRight } from "lucide-react";

const MermaidDiagram = lazy(() => import("./MermaidDiagram"));

const ProjectCard = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");

    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isModalOpen]);

    const getLinks = (text) => {
        if (!text) return { source: null, demo: null };
        const links = {};
        const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
        let match;
        while ((match = regex.exec(text)) !== null) {
            const label = match[1].toLowerCase();
            const url = match[2];
            if (label.includes("source code") || label.includes("code")) {
                links.source = url;
            } else if (label.includes("demo") || label.includes("live")) {
                links.demo = url;
            }
        }
        return links;
    };

    const fallbackLinks = project.links ? getLinks(project.links) : { source: null, demo: null };
    const source = project.githubUrl ?? fallbackLinks.source;
    const demo = project.demoUrl !== undefined ? project.demoUrl : fallbackLinks.demo;

    const ProjectIcon = project.iconType === "store" ? Store : project.iconType === "layers" ? Layers : FileCode;

    return (
        <>
            {/* Gallery Card View (Button to open Modal) */}
            <div
                className="border border-border/60 rounded-md overflow-hidden bg-card hover:bg-black/[0.04] dark:hover:bg-white/[0.04] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer shadow-sm min-h-[100px] flex flex-col justify-between"
                onClick={() => setIsModalOpen(true)}
            >
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-secondary rounded-md mt-0.5 flex-shrink-0">
                            <ProjectIcon className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-[16px] text-foreground hover:underline decoration-muted-foreground/50 underline-offset-4 flex items-center gap-2">
                                {project.title.split('\\-')[0] || project.title}
                            </h3>
                            {project.summary && (
                                <p className="text-xs text-muted-foreground mt-1 leading-relaxed max-w-xl">
                                    {project.summary}
                                </p>
                            )}
                            <div className="flex flex-wrap gap-1 mt-2.5">
                                {project.stack.slice(0, 5).map((tech) => (
                                    <Badge
                                        key={tech}
                                        variant="secondary"
                                        className="font-mono text-[10px] font-normal px-2 py-0.5 rounded-[4px] bg-secondary/80 text-muted-foreground hover:bg-secondary"
                                    >
                                        {tech}
                                    </Badge>
                                ))}
                                {project.stack.length > 5 && (
                                    <span className="font-mono text-[10px] text-muted-foreground self-center px-1">
                                        +{project.stack.length - 5}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-2 sm:mt-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/40 gap-1.5 flex-shrink-0">
                        <span className="text-xs font-mono text-muted-foreground">{project.date}</span>
                    </div>
                </div>

                {/* Card Action Buttons (always visible at bottom) */}
                {(source || demo) && (
                    <div
                        className="px-5 py-2.5 bg-muted/20 border-t border-border/40 flex items-center justify-end gap-2"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {source && (
                            <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="h-7 px-2.5 text-xs gap-1.5 font-mono rounded bg-background hover:bg-secondary transition-colors"
                            >
                                <a
                                    href={source}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Github className="w-3.5 h-3.5" />
                                    <span>Source Code</span>
                                </a>
                            </Button>
                        )}
                        {demo && (
                            <Button
                                asChild
                                variant="default"
                                size="sm"
                                className="h-7 px-2.5 text-xs gap-1.5 font-mono rounded transition-colors"
                            >
                                <a
                                    href={demo}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    <span>Live Demo</span>
                                </a>
                            </Button>
                        )}
                    </div>
                )}
            </div>

            {/* Notion Modal Popup */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm"
                    onClick={() => setIsModalOpen(false)}
                >
                    {/* Modal Content container */}
                    <div
                        className="bg-background w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl border border-border/50 flex flex-col smooth-scroll relative animate-in fade-in zoom-in-95 duration-200"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Header Cover Layer */}
                        <div className="w-full h-32 md:h-44 bg-gradient-to-r from-secondary via-secondary/70 to-secondary/90 flex items-start justify-end p-4 relative border-b border-border/40">
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setIsModalOpen(false); }}
                                className="bg-background/60 hover:bg-background backdrop-blur-md rounded-full h-8 w-8 flex items-center justify-center transition-colors z-10 cursor-pointer border border-border/50"
                            >
                                <X className="h-4 w-4 text-foreground" />
                            </button>
                        </div>

                        <div className="p-6 md:px-12 md:pb-12 relative -mt-10 md:-mt-12">
                            {/* Page Icon Over Cover */}
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg bg-background border-4 border-background flex items-center justify-center mb-6 shadow-sm">
                                <ProjectIcon className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground" />
                            </div>

                            <h2 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight">{project.title.split('\\-')[0] || project.title}</h2>
                            <p className="text-muted-foreground font-mono text-xs md:text-sm mb-6">{project.date}</p>

                            {/* Properties Area (Look like notion database properties) */}
                            <div className="flex flex-col gap-2.5 mb-6 text-[13px] bg-secondary/30 p-3.5 rounded-lg border border-border/50">
                                <div className="flex items-start gap-4">
                                    <span className="text-muted-foreground w-24 flex-shrink-0">Stack</span>
                                    <div className="flex flex-wrap gap-1.5 flex-1">
                                        {project.stack.map((tech) => (
                                            <Badge key={tech} variant="secondary" className="font-mono text-[10px] font-normal rounded-[4px] bg-secondary text-foreground/80 px-2 py-0.5 h-5">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-muted-foreground w-24 flex-shrink-0">Type</span>
                                    <span className="text-foreground">Personal Project</span>
                                </div>
                                {project.architecture && (
                                    <div className="flex items-start gap-4">
                                        <span className="text-muted-foreground w-24 flex-shrink-0">Architecture</span>
                                        <span className="text-foreground font-mono text-xs">{project.architecture.name}</span>
                                    </div>
                                )}
                            </div>

                            {/* Notion-style Tabs for Overview vs Architecture Flow */}
                            <div className="flex items-center gap-2 border-b border-border/60 mb-6 pb-1">
                                <button
                                    onClick={() => setActiveTab("overview")}
                                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                                        activeTab === "overview"
                                            ? "bg-secondary text-foreground font-semibold"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    Overview & Highlights
                                </button>
                                {project.architecture && (
                                    <button
                                        onClick={() => setActiveTab("architecture")}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                                            activeTab === "architecture"
                                                ? "bg-secondary text-foreground font-semibold"
                                                : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        <span>System Flow</span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    </button>
                                )}
                            </div>

                            {activeTab === "overview" ? (
                                <ul className="list-disc list-outside ml-5 space-y-2.5 text-[14px] text-foreground/90 leading-relaxed mb-8">
                                    {project.description.map((desc, i) => (
                                        <li key={i} dangerouslySetInnerHTML={{ __html: desc.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>') }} />
                                    ))}
                                </ul>
                            ) : (
                                <div className="mb-8 space-y-5">
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {project.architecture.description}
                                    </p>
                                    
                                    {/* Mermaid Visual Diagram Custom Notion Styled */}
                                    {project.architecture.mermaid && (
                                        <div className="rounded-lg border border-border/70 bg-secondary/30 p-4 font-mono text-xs overflow-hidden">
                                            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-sans font-semibold mb-3">
                                                System Architecture Diagram
                                            </div>
                                            <Suspense fallback={<div className="h-32 flex items-center justify-center text-xs text-muted-foreground font-mono">Loading architecture diagram...</div>}>
                                                <MermaidDiagram chart={project.architecture.mermaid} />
                                            </Suspense>
                                        </div>
                                    )}

                                    {/* Architecture Flow Stepper */}
                                    <div className="rounded-lg border border-border/60 bg-secondary/20 p-4 font-mono text-xs space-y-3">
                                        <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-sans font-semibold mb-2">Data & Request Lifecycle</div>
                                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 flex-wrap">
                                            {project.architecture.steps.map((step, idx) => (
                                                <div key={idx} className="flex items-center gap-2">
                                                    <div className="px-2.5 py-1.5 rounded bg-background border border-border/80 shadow-xs flex items-center gap-2 text-foreground">
                                                        <span className="w-4 h-4 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center font-bold">
                                                            {idx + 1}
                                                        </span>
                                                        <span>{step}</span>
                                                    </div>
                                                    {idx < project.architecture.steps.length - 1 && (
                                                        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/60 hidden md:block" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-wrap gap-3 w-full pt-4 border-t border-border/50">
                                {source && (
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="gap-2 h-9 px-4 text-xs font-medium rounded-md bg-background hover:bg-secondary transition-colors"
                                    >
                                        <a href={source} target="_blank" rel="noreferrer">
                                            <Github className="w-4 h-4" /> Source Code
                                        </a>
                                    </Button>
                                )}
                                {demo && (
                                    <Button
                                        asChild
                                        variant="default"
                                        className="gap-2 h-9 px-4 text-xs font-medium rounded-md transition-colors"
                                    >
                                        <a href={demo} target="_blank" rel="noreferrer">
                                            <ExternalLink className="w-4 h-4" /> Live Demo
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProjectCard;
