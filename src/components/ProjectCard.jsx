import { Suspense, lazy, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Github, FileCode, Store, Layers, X, ArrowRight, Camera, FileText, Network, Info } from "lucide-react";
import InlineText from "./InlineText";
import ScreenshotGallery from "./ScreenshotGallery";
import ProjectCaseStudy from "./ProjectCaseStudy";

const MermaidDiagram = lazy(() => import("./MermaidDiagram"));

const TAB_ITEMS = [
    { id: "overview", label: "Overview", icon: Info },
    { id: "screenshots", label: "Screenshots", icon: Camera },
    { id: "architecture", label: "System Flow", icon: Network },
    { id: "caseStudy", label: "Case Study", icon: FileText }
];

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

    useEffect(() => {
        if (!isModalOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape" && !document.querySelector('[data-screenshot-lightbox="true"]')) {
                setIsModalOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isModalOpen]);

    const source = project.githubUrl;
    const demo = project.demoUrl;
    const ProjectIcon = project.iconType === "store" ? Store : project.iconType === "layers" ? Layers : FileCode;
    const screenshots = project.screenshots || [];

    const openModal = () => {
        setActiveTab("overview");
        setIsModalOpen(true);
    };

    const modalId = `project-modal-${project.id}`;

    return (
        <>
            {/* Gallery Card View (Click to open Modal) */}
            <div
                className="border border-border/60 rounded-md overflow-hidden bg-card hover:bg-black/[0.04] dark:hover:bg-white/[0.04] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer shadow-sm min-h-[100px] flex flex-col justify-between min-w-0"
                onClick={openModal}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openModal();
                    }
                }}
                aria-label={`Open ${project.name} details`}
            >
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4 min-w-0">
                    <div className="flex items-start gap-3 min-w-0">
                        <div className="p-2 bg-secondary rounded-md mt-0.5 flex-shrink-0">
                            <ProjectIcon className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                            <h3 className="font-semibold text-[16px] text-foreground hover:underline decoration-muted-foreground/50 underline-offset-4 flex flex-wrap items-center gap-x-2 gap-y-1">
                                <span>{project.name}</span>
                                <span className="text-[11px] font-normal text-muted-foreground">{project.subtitle}</span>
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
                        className="px-5 py-2.5 bg-muted/20 border-t border-border/40 flex flex-wrap items-center justify-end gap-2"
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

            {/* Notion Modal Popup — portaled to body so transformed reveal sections don't trap position: fixed */}
            {isModalOpen && typeof document !== "undefined" && createPortal(
                <div
                    className="fixed inset-0 z-[100] overflow-y-auto bg-black/50 backdrop-blur-sm"
                    onClick={() => setIsModalOpen(false)}
                    role="presentation"
                >
                    <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
                        <div
                            className="bg-background w-full max-w-3xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] md:max-h-[88vh] rounded-xl shadow-2xl border border-border/50 flex flex-col relative overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                            onClick={e => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby={modalId}
                        >
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setIsModalOpen(false); }}
                                className="absolute right-3 top-3 z-30 bg-background/80 hover:bg-background backdrop-blur-md rounded-full h-8 w-8 flex items-center justify-center transition-colors cursor-pointer border border-border/50"
                                aria-label="Close project details"
                            >
                                <X className="h-4 w-4 text-foreground" />
                            </button>

                            <div className="overflow-y-auto overscroll-contain smooth-scroll min-w-0">
                                {/* Header Cover Layer */}
                                <div className="w-full h-28 sm:h-32 md:h-44 bg-gradient-to-r from-secondary via-secondary/70 to-secondary/90 relative border-b border-border/40" />

                                <div className="p-4 sm:p-6 md:px-12 md:pb-12 relative -mt-10 md:-mt-12 min-w-0">
                                    {/* Page Icon Over Cover */}
                                    <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg bg-background border-4 border-background flex items-center justify-center mb-4 sm:mb-6 shadow-sm">
                                        <ProjectIcon className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 text-muted-foreground" />
                                    </div>

                                    <h2 id={modalId} className="text-xl sm:text-2xl md:text-3xl font-bold mb-1.5 tracking-tight">
                                        {project.name}
                                    </h2>
                                    <p className="text-muted-foreground font-mono text-xs md:text-sm mb-1">{project.subtitle}</p>
                                    <p className="text-muted-foreground font-mono text-[11px] md:text-xs mb-5">{project.date}</p>

                                    {/* Properties Area (Look like notion database properties) */}
                                    <div className="flex flex-col gap-2.5 mb-5 sm:mb-6 text-[13px] bg-secondary/30 p-3.5 rounded-lg border border-border/50">
                                        <div className="flex items-start gap-2 sm:gap-4">
                                            <span className="text-muted-foreground w-20 sm:w-24 flex-shrink-0">Stack</span>
                                            <div className="flex flex-wrap gap-1.5 flex-1 min-w-0">
                                                {project.stack.map((tech) => (
                                                    <Badge key={tech} variant="secondary" className="font-mono text-[10px] font-normal rounded-[4px] bg-secondary text-foreground/80 px-2 py-0.5 h-5">
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2 sm:gap-4">
                                            <span className="text-muted-foreground w-20 sm:w-24 flex-shrink-0">Type</span>
                                            <span className="text-foreground">Personal Project</span>
                                        </div>
                                        {project.architecture && (
                                            <div className="flex items-start gap-2 sm:gap-4">
                                                <span className="text-muted-foreground w-20 sm:w-24 flex-shrink-0">Architecture</span>
                                                <span className="text-foreground font-mono text-xs break-words min-w-0">{project.architecture.name}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Notion-style Tabs */}
                                    <div className="flex flex-wrap items-center gap-1.5 border-b border-border/60 mb-5 pb-1.5">
                                        {TAB_ITEMS.map((tab) => {
                                            const TabIcon = tab.icon;
                                            const isActive = activeTab === tab.id;
                                            return (
                                                <button
                                                    key={tab.id}
                                                    onClick={() => setActiveTab(tab.id)}
                                                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors ${
                                                        isActive
                                                            ? "bg-secondary text-foreground font-semibold"
                                                            : "text-muted-foreground hover:text-foreground"
                                                    }`}
                                                >
                                                    <TabIcon className="w-3.5 h-3.5" />
                                                    <span>{tab.label}</span>
                                                    {tab.id === "screenshots" && screenshots.length > 0 && (
                                                        <span className="font-mono text-[10px] text-muted-foreground/70">({screenshots.length})</span>
                                                    )}
                                                    {tab.id === "architecture" && (
                                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {activeTab === "overview" && (
                                        <div className="mb-8 space-y-4">
                                            {project.screenshots?.[0] && (
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveTab("screenshots")}
                                                    className="group relative block w-full overflow-hidden rounded-lg border border-border/60 bg-secondary/20 text-left"
                                                >
                                                    <img
                                                        src={project.screenshots[0].src}
                                                        alt={project.screenshots[0].alt}
                                                        width={1440}
                                                        height={900}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01] sm:aspect-[16/7]"
                                                    />
                                                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded border border-border/50 bg-background/85 px-2 py-1 text-[10px] font-mono text-foreground shadow-sm backdrop-blur-sm">
                                                        <Camera className="w-3 h-3" />
                                                        View {screenshots.length} screenshots
                                                    </span>
                                                </button>
                                            )}
                                            <ul className="list-disc list-outside ml-5 space-y-2.5 text-[14px] text-foreground/90 leading-relaxed mb-8">
                                                {project.overview.map((desc, i) => (
                                                    <li key={i}>
                                                        <InlineText text={desc} />
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {activeTab === "screenshots" && (
                                        <div className="mb-8">
                                            <ScreenshotGallery
                                                screenshots={screenshots}
                                                note={project.screenshotNote}
                                                theme="light"
                                                layout="grid"
                                            />
                                        </div>
                                    )}

                                    {activeTab === "architecture" && project.architecture && (
                                        <div className="mb-8 space-y-5">
                                            <p className="text-xs text-muted-foreground leading-relaxed">
                                                {project.architecture.description}
                                            </p>

                                            {/* Mermaid Visual Diagram Custom Notion Styled */}
                                            {project.architecture.mermaid && (
                                                <div className="rounded-lg border border-border/70 bg-secondary/30 p-3 sm:p-4 font-mono text-xs min-w-0 overflow-hidden">
                                                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-3">
                                                        <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-sans font-semibold">
                                                            System Architecture Diagram
                                                        </div>
                                                        <span className="text-[9px] text-muted-foreground/70 font-sans">
                                                            Scroll horizontally if needed
                                                        </span>
                                                    </div>
                                                    <div className="rounded-md border border-zinc-800 bg-[#0f1219] p-2 overflow-hidden">
                                                        <Suspense fallback={<div className="h-32 flex items-center justify-center text-xs text-zinc-400 font-mono">Loading architecture diagram...</div>}>
                                                            <MermaidDiagram chart={project.architecture.mermaid} />
                                                        </Suspense>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Architecture Flow Stepper */}
                                            <div className="rounded-lg border border-border/60 bg-secondary/20 p-3 sm:p-4 font-mono text-xs space-y-3">
                                                <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-sans font-semibold mb-2">Data & Request Lifecycle</div>
                                                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 flex-wrap">
                                                    {project.architecture.steps.map((step, idx) => (
                                                        <div key={idx} className="flex items-center gap-2 min-w-0">
                                                            <div className="px-2.5 py-1.5 rounded bg-background border border-border/80 shadow-xs flex items-center gap-2 text-foreground min-w-0">
                                                                <span className="w-4 h-4 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center font-bold flex-shrink-0">
                                                                    {idx + 1}
                                                                </span>
                                                                <span className="break-words">{step}</span>
                                                            </div>
                                                            {idx < project.architecture.steps.length - 1 && (
                                                                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/60 hidden md:block flex-shrink-0" />
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === "caseStudy" && (
                                        <div className="mb-8">
                                            <ProjectCaseStudy caseStudy={project.caseStudy} theme="light" />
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
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

export default ProjectCard;
