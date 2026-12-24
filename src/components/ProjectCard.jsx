import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
    Calendar,
    Camera,
    Code2,
    ExternalLink,
    FileCode,
    FileText,
    Github,
    Info,
    Layers,
    Network,
    Store,
    X
} from "lucide-react";
import InlineText from "./InlineText";
import ScreenshotGallery from "./ScreenshotGallery";
import ProjectCaseStudy from "./ProjectCaseStudy";
import ArchitectureDiagram from "./ArchitectureDiagram";

const TAB_ITEMS = [
    { id: "overview", label: "Overview", icon: Info },
    { id: "screenshots", label: "Screenshots", icon: Camera },
    { id: "architecture", label: "System Flow", icon: Network },
    { id: "caseStudy", label: "Case Study", icon: FileText }
];

const ProjectCard = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");
    const modalScrollRef = useRef(null);

    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isModalOpen]);

    useEffect(() => {
        if (!isModalOpen) return;

        const handleKeyDown = (event) => {
            if (
                event.key === "Escape" &&
                !document.querySelector('[data-screenshot-lightbox="true"]')
            ) {
                setIsModalOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isModalOpen]);

    const source = project.githubUrl;
    const demo = project.demoUrl;
    const demoLabel = project.demoLabel || "Live Demo";
    const ProjectIcon =
        project.iconType === "store" ? Store : project.iconType === "layers" ? Layers : FileCode;
    const screenshots = project.screenshots || [];

    const coverSrc = project.cover?.src || screenshots[0]?.src || null;
    const coverAlt = project.cover?.alt || screenshots[0]?.alt || `${project.name} cover image`;
    const coverPosition = project.cover?.position || "center top";

    const openModal = () => {
        setActiveTab("overview");
        setIsModalOpen(true);
    };

    const switchTab = (tabId) => {
        setActiveTab(tabId);
        if (modalScrollRef.current) modalScrollRef.current.scrollTop = 0;
    };

    const modalId = `project-modal-${project.id}`;

    return (
        <>
            {/* Gallery Card View (Click to open Modal) */}
            <div
                className="flex min-h-[100px] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-lg border border-border/60 bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:bg-black/[0.03] hover:shadow-md dark:hover:bg-white/[0.04]"
                onClick={openModal}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openModal();
                    }
                }}
                aria-label={`Open ${project.name} details`}
            >
                <div className="flex min-w-0 flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-start">
                    <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 flex-shrink-0 rounded-md bg-secondary p-2">
                            <ProjectIcon className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                            <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[16px] font-semibold text-foreground hover:underline hover:decoration-muted-foreground/50 hover:underline-offset-4">
                                <span>{project.name}</span>
                                <span className="text-[11px] font-normal text-muted-foreground">
                                    {project.subtitle}
                                </span>
                            </h3>
                            {project.summary && (
                                <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted-foreground">
                                    {project.summary}
                                </p>
                            )}
                            <div className="mt-2.5 flex flex-wrap gap-1">
                                {project.stack.slice(0, 5).map((tech) => (
                                    <Badge
                                        key={tech}
                                        variant="secondary"
                                        className="rounded-[4px] bg-secondary/80 px-2 py-0.5 font-mono text-[10px] font-normal text-muted-foreground hover:bg-secondary"
                                    >
                                        {tech}
                                    </Badge>
                                ))}
                                {project.stack.length > 5 && (
                                    <span className="self-center px-1 font-mono text-[10px] text-muted-foreground">
                                        +{project.stack.length - 5}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="mt-2 flex w-full flex-shrink-0 flex-col items-start justify-between gap-1.5 border-t border-border/40 pt-2 sm:mt-0 sm:w-auto sm:items-end sm:border-t-0 sm:pt-0">
                        <span className="font-mono text-xs text-muted-foreground">{project.date}</span>
                    </div>
                </div>

                {/* Card Action Buttons (always visible at bottom) */}
                {(source || demo) && (
                    <div
                        className="flex flex-wrap items-center justify-end gap-2 border-t border-border/40 bg-muted/20 px-5 py-2.5"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {source && (
                            <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="h-7 gap-1.5 rounded px-2.5 text-xs font-mono transition-colors hover:bg-secondary"
                            >
                                <a
                                    href={source}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(event) => event.stopPropagation()}
                                >
                                    <Github className="h-3.5 w-3.5" />
                                    <span>Source Code</span>
                                </a>
                            </Button>
                        )}
                        {demo && (
                            <Button
                                asChild
                                variant="default"
                                size="sm"
                                className="h-7 gap-1.5 rounded px-2.5 text-xs font-mono transition-colors"
                            >
                                <a
                                    href={demo}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(event) => event.stopPropagation()}
                                >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>{demoLabel}</span>
                                </a>
                            </Button>
                        )}
                    </div>
                )}
            </div>

            {/* Full-screen / near-full-screen project modal, portaled to body */}
            {isModalOpen &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        className="fixed inset-0 z-[100] flex items-stretch justify-center bg-black/55 backdrop-blur-sm md:items-center md:p-4 lg:p-6"
                        onClick={() => setIsModalOpen(false)}
                        role="presentation"
                    >
                        <div
                            className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-background shadow-2xl md:h-[calc(100dvh-2rem)] md:max-w-[1180px] md:rounded-2xl md:border md:border-border/60 lg:h-[calc(100dvh-3rem)]"
                            onClick={(event) => event.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby={modalId}
                        >
                            {/* Sticky header with close button and tabs */}
                            <header className="sticky top-0 z-20 flex-shrink-0 border-b border-border/60 bg-background/95 backdrop-blur-md">
                                <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-3 sm:px-8">
                                    <div className="flex min-w-0 flex-1 items-center gap-3">
                                        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-border/60 bg-secondary sm:h-10 sm:w-10">
                                            <ProjectIcon className="h-4 w-4 text-foreground/80 sm:h-5 sm:w-5" />
                                        </span>
                                        <div className="min-w-0">
                                            <h2
                                                id={modalId}
                                                className="truncate text-sm font-semibold text-foreground sm:text-base"
                                            >
                                                {project.name}
                                            </h2>
                                            <p className="truncate font-mono text-[10px] text-muted-foreground sm:text-[11px]">
                                                {project.subtitle}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-shrink-0 items-center gap-1.5">
                                        {demo && (
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                                className="hidden h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium sm:inline-flex"
                                            >
                                                <a
                                                    href={demo}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    onClick={(event) => event.stopPropagation()}
                                                >
                                                    <ExternalLink className="h-3.5 w-3.5" />
                                                    {demoLabel}
                                                </a>
                                            </Button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                setIsModalOpen(false);
                                            }}
                                            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            aria-label="Close project details"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="mx-auto w-full max-w-5xl px-4 pb-2.5 sm:px-8">
                                    <div
                                        className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap sm:items-center"
                                        role="tablist"
                                        aria-label="Project sections"
                                    >
                                        {TAB_ITEMS.map((tab) => {
                                            const TabIcon = tab.icon;
                                            const isActive = activeTab === tab.id;
                                            return (
                                                <button
                                                    key={tab.id}
                                                    type="button"
                                                    role="tab"
                                                    aria-selected={isActive}
                                                    onClick={() => switchTab(tab.id)}
                                                    className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:justify-start sm:text-xs ${
                                                        isActive
                                                            ? "bg-secondary font-semibold text-foreground"
                                                            : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                                                    }`}
                                                >
                                                    <TabIcon className="h-3.5 w-3.5" />
                                                    <span>{tab.label}</span>
                                                    {tab.id === "screenshots" && screenshots.length > 0 && (
                                                        <span className="font-mono text-[10px] text-muted-foreground/70">
                                                            ({screenshots.length})
                                                        </span>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </header>

                            <div
                                ref={modalScrollRef}
                                className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
                                data-project-modal-scroll="true"
                            >
                                {/* Cover banner (R2 screenshot or a tidy fallback) */}
                                <div className="relative h-40 w-full overflow-hidden border-b border-border/60 bg-secondary/40 sm:h-56 md:h-64">
                                    {coverSrc ? (
                                        <>
                                            <img
                                                src={coverSrc}
                                                alt={coverAlt}
                                                width={1440}
                                                height={900}
                                                decoding="async"
                                                className="h-full w-full object-cover"
                                                style={{ objectPosition: coverPosition }}
                                            />
                                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
                                        </>
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/70 to-secondary/90">
                                            <div
                                                className="absolute inset-0 opacity-40"
                                                style={{
                                                    backgroundImage:
                                                        "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
                                                    backgroundSize: "24px 24px"
                                                }}
                                            />
                                            <div className="absolute inset-0 flex items-center justify-end pr-8 opacity-25">
                                                <ProjectIcon className="h-24 w-24 text-foreground" />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-8 sm:py-8">
                                    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                                                {project.name}
                                            </h3>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                {project.subtitle}
                                            </p>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                                            <span className="inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-secondary/30 px-2 py-1">
                                                <Calendar className="h-3 w-3" />
                                                {project.date}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-secondary/30 px-2 py-1">
                                                <Code2 className="h-3 w-3" />
                                                Personal Project
                                            </span>
                                        </div>
                                    </div>

                                    {/* Properties Area (Notion-like database properties) */}
                                    <div className="mb-6 flex flex-col gap-2.5 rounded-xl border border-border/60 bg-secondary/20 p-3.5 text-[13px] sm:p-4">
                                        <div className="flex items-start gap-2 sm:gap-4">
                                            <span className="w-20 flex-shrink-0 text-muted-foreground sm:w-24">
                                                Stack
                                            </span>
                                            <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                                                {project.stack.map((tech) => (
                                                    <Badge
                                                        key={tech}
                                                        variant="secondary"
                                                        className="h-5 rounded-[4px] bg-secondary px-2 py-0.5 font-mono text-[10px] font-normal text-foreground/80"
                                                    >
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                        {project.architecture && (
                                            <div className="flex items-start gap-2 sm:gap-4">
                                                <span className="w-20 flex-shrink-0 text-muted-foreground sm:w-24">
                                                    Architecture
                                                </span>
                                                <span className="min-w-0 break-words font-mono text-xs text-foreground">
                                                    {project.architecture.name}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {activeTab === "overview" && (
                                        <ul className="space-y-3 text-[15px] leading-7 text-foreground/85">
                                            {project.overview.map((desc, index) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <span
                                                        className="mt-[0.65rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-muted-foreground/50"
                                                        aria-hidden="true"
                                                    />
                                                    <span className="min-w-0 max-w-[70ch]">
                                                        <InlineText text={desc} />
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {activeTab === "screenshots" && (
                                        <ScreenshotGallery
                                            screenshots={screenshots}
                                            note={project.screenshotNote}
                                        />
                                    )}

                                    {activeTab === "architecture" && project.architecture && (
                                        <ArchitectureDiagram
                                            architecture={project.architecture}
                                            accent={project.accent || "bg-foreground"}
                                        />
                                    )}

                                    {activeTab === "caseStudy" && (
                                        <ProjectCaseStudy caseStudy={project.caseStudy} />
                                    )}

                                    <div className="mt-8 flex flex-wrap gap-3 border-t border-border/50 pt-5">
                                        {source && (
                                            <Button
                                                asChild
                                                variant="outline"
                                                className="h-9 gap-2 rounded-md px-4 text-xs font-medium transition-colors hover:bg-secondary"
                                            >
                                                <a href={source} target="_blank" rel="noreferrer">
                                                    <Github className="h-4 w-4" /> Source Code
                                                </a>
                                            </Button>
                                        )}
                                        {demo && (
                                            <Button
                                                asChild
                                                variant="default"
                                                className="h-9 gap-2 rounded-md px-4 text-xs font-medium transition-colors"
                                            >
                                                <a href={demo} target="_blank" rel="noreferrer">
                                                    <ExternalLink className="h-4 w-4" /> {demoLabel}
                                                </a>
                                            </Button>
                                        )}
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
