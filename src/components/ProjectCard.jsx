import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
    ExternalLink,
    Github,
    FileCode,
    Store,
    Layers,
    X,
    Maximize2,
    Minimize2,
    FileText,
    Images,
    GitBranch,
    BookOpen
} from "lucide-react";
import InlineText from "./InlineText";
import ScreenshotGallery from "./ScreenshotGallery";
import ProjectCaseStudy from "./ProjectCaseStudy";
import ArchitectureDiagram from "./ArchitectureDiagram";

const TAB_ITEMS = [
    { id: "overview", label: "Overview", icon: FileText },
    { id: "screenshots", label: "Screenshots", icon: Images },
    { id: "architecture", label: "System Flow", icon: GitBranch },
    { id: "caseStudy", label: "Case Study", icon: BookOpen }
];

const ProjectCard = ({ project }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");
    const modalScrollRef = useRef(null);
    const tabsRef = useRef(null);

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
                setIsFullscreen(false);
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

    const coverSrc = project.cover?.src || null;
    const coverAlt = project.cover?.alt || `${project.name} cover image`;
    const coverPosition = project.cover?.position || "center";

    const openModal = () => {
        setActiveTab("overview");
        setIsFullscreen(false);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsFullscreen(false);
    };

    const switchTab = (tabId) => {
        setActiveTab(tabId);
    };

    useLayoutEffect(() => {
        if (!isModalOpen) return;

        const modal = modalScrollRef.current;
        if (!modal) return;

        if (activeTab === "overview") {
            modal.scrollTop = 0;
            return;
        }

        const tabs = tabsRef.current;
        if (!tabs) return;

        const offset =
            tabs.getBoundingClientRect().top -
            modal.getBoundingClientRect().top +
            modal.scrollTop -
            12;
        modal.scrollTop = Math.max(0, offset);
    }, [activeTab, isModalOpen]);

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
                <div className="flex min-w-0 flex-col justify-between gap-[var(--density-card-gap)] px-[var(--density-card-px)] py-[var(--density-card-py)] sm:flex-row sm:items-start">
                    <div className="flex min-w-0 items-start gap-[var(--density-space-3)]">
                        <div className="mt-0.5 flex-shrink-0 rounded-md bg-secondary p-2">
                            <ProjectIcon className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                            <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[length:var(--density-text-project-title)] font-semibold text-foreground hover:underline hover:decoration-muted-foreground/50 hover:underline-offset-4">
                                <span>{project.name}</span>
                                <span className="text-[11px] font-normal text-muted-foreground">
                                    {project.subtitle}
                                </span>
                            </h3>
                            {project.summary && (
                                <p className="mt-1 max-w-xl text-[length:var(--density-text-meta)] leading-relaxed text-muted-foreground">
                                    {project.summary}
                                </p>
                            )}
                            <div className="mt-[var(--density-space-2-5)] flex flex-wrap gap-1">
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
                        className="flex flex-wrap items-center justify-end gap-[var(--density-space-2)] border-t border-border/40 bg-muted/20 px-[var(--density-card-px)] py-[var(--density-space-2-5)]"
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

            {/* Project modal, restored to the original centered Notion-like geometry and portaled to body */}
            {isModalOpen &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all duration-200 motion-reduce:transition-none ${
                            isFullscreen ? "!items-stretch p-0" : "p-4 sm:p-6"
                        }`}
                        onClick={closeModal}
                        role="presentation"
                    >
                        <div
                            ref={modalScrollRef}
                            className={`smooth-scroll relative flex w-full flex-col overflow-y-auto bg-background shadow-2xl animate-in fade-in zoom-in-95 duration-200 transition-all motion-reduce:transition-none ${
                                isFullscreen
                                    ? "h-full max-h-full max-w-none rounded-none border-0"
                                    : "max-h-[85vh] max-w-3xl rounded-xl border border-border/50"
                            }`}
                            onClick={(event) => event.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby={modalId}
                            data-project-modal="true"
                            data-project-modal-scroll="true"
                            data-project-modal-fullscreen={isFullscreen ? "true" : "false"}
                        >
                            {/* Header Cover Layer */}
                            <div className="density-modal-cover relative flex h-32 w-full flex-shrink-0 items-start justify-end overflow-hidden border-b border-border/40 bg-gradient-to-r from-secondary via-secondary/70 to-secondary/90 p-[var(--density-card-pad)] md:h-44">
                                {coverSrc ? (
                                    <img
                                        src={coverSrc}
                                        alt={coverAlt}
                                        width={1440}
                                        height={900}
                                        decoding="async"
                                        className="absolute inset-0 h-full w-full object-cover"
                                        style={{ objectPosition: coverPosition }}
                                    />
                                ) : (
                                    <>
                                        <div
                                            className="absolute inset-0 opacity-40 dark:opacity-25"
                                            aria-hidden="true"
                                            style={{
                                                backgroundImage:
                                                    "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
                                                backgroundSize: "24px 24px"
                                            }}
                                        />
                                        <div
                                            className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90"
                                            aria-hidden="true"
                                        />
                                    </>
                                )}
                                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background/80 via-background/25 to-transparent" aria-hidden="true" />
                                <div className="relative z-10 flex items-center gap-1 rounded-full border border-border/60 bg-background/95 p-1 shadow-md backdrop-blur-md">
                                    <button
                                        type="button"
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            setIsFullscreen((prev) => !prev);
                                        }}
                                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        aria-label={
                                            isFullscreen
                                                ? "Exit full screen"
                                                : "Open project details in full screen"
                                        }
                                        aria-pressed={isFullscreen}
                                        title={isFullscreen ? "Exit full screen" : "Full screen"}
                                    >
                                        {isFullscreen ? (
                                            <Minimize2 className="h-4 w-4 text-foreground" aria-hidden="true" />
                                        ) : (
                                            <Maximize2 className="h-4 w-4 text-foreground" aria-hidden="true" />
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            closeModal();
                                        }}
                                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        aria-label="Close project details"
                                        title="Close"
                                    >
                                        <X className="h-4 w-4 text-foreground" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>

                            <div
                                className={`density-modal-content relative -mt-10 p-[var(--density-modal-pad)] md:px-[var(--density-modal-px)] md:pb-[var(--density-modal-pb)] md:-mt-12 ${
                                    isFullscreen ? "mx-auto w-full max-w-4xl" : "w-full"
                                }`}
                            >
                                {/* Project Icon overlapping the cover */}
                                <div className="mb-[var(--density-space-6)] flex h-[var(--density-modal-icon)] w-[var(--density-modal-icon)] items-center justify-center rounded-lg border-4 border-background bg-background shadow-sm md:h-[var(--density-modal-icon-md)] md:w-[var(--density-modal-icon-md)]">
                                    <ProjectIcon className="h-8 w-8 text-muted-foreground md:h-10 md:w-10" />
                                </div>

                                {/* Project identity (rendered once, above the tabs) */}
                                <h2
                                    id={modalId}
                                    className="mb-[var(--density-space-2)] text-[length:var(--density-text-h3)] font-bold tracking-tight md:text-[length:var(--density-text-h2)]"
                                >
                                    {project.name}
                                </h2>
                                <div className="mb-[var(--density-space-6)] flex flex-wrap items-center gap-x-[var(--density-space-2-5)] gap-y-1 font-mono text-[length:var(--density-text-meta)] text-muted-foreground md:text-[length:var(--density-text-body-sm)]">
                                    <span>{project.subtitle}</span>
                                    <span className="text-border" aria-hidden="true">
                                        |
                                    </span>
                                    <span>{project.date}</span>
                                </div>

                                {/* Properties Area (Notion-like database properties) */}
                                <div className="mb-[var(--density-space-5)] flex min-w-0 flex-col gap-[var(--density-space-2-5)] overflow-hidden rounded-lg border border-border/50 bg-secondary/30 p-[var(--density-properties-pad)] text-[length:var(--density-text-copy)]">
                                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-start sm:gap-4">
                                        <span className="flex-shrink-0 text-muted-foreground sm:w-24">
                                            Stack
                                        </span>
                                        <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                                            {project.stack.map((tech) => (
                                                <Badge
                                                    key={tech}
                                                    variant="secondary"
                                                    className="h-auto min-h-[1.25rem] max-w-full whitespace-normal break-words rounded-[4px] bg-secondary px-2 py-0.5 font-mono text-[10px] font-normal text-foreground/80"
                                                >
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                                        <span className="flex-shrink-0 text-muted-foreground sm:w-24">
                                            Type
                                        </span>
                                        <span className="min-w-0 text-foreground">
                                            Personal Project
                                        </span>
                                    </div>
                                    {project.architecture && (
                                        <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-start sm:gap-4">
                                            <span className="flex-shrink-0 text-muted-foreground sm:w-24">
                                                Architecture
                                            </span>
                                            <span className="min-w-0 break-words font-mono text-xs text-foreground">
                                                {project.architecture.name}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Tabs: icon-only inactive + expanding active label on mobile, full labels on sm+ */}
                                <div
                                    ref={tabsRef}
                                    data-project-tabs="true"
                                    className="mb-[var(--density-space-5)] flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-border/60 pb-1.5 sm:gap-[var(--density-space-2)]"
                                    role="tablist"
                                    aria-label="Project sections"
                                >
                                    {TAB_ITEMS.map((tab) => {
                                        const isActive = activeTab === tab.id;
                                        const TabIcon = tab.icon;
                                        const countLabel =
                                            tab.id === "screenshots" && screenshots.length > 0
                                                ? ` (${screenshots.length})`
                                                : "";
                                        return (
                                            <button
                                                key={tab.id}
                                                type="button"
                                                role="tab"
                                                aria-selected={isActive}
                                                aria-label={`${tab.label}${countLabel}`}
                                                title={`${tab.label}${countLabel}`}
                                                onClick={() => switchTab(tab.id)}
                                                className={`inline-flex flex-shrink-0 items-center justify-center rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3 ${
                                                    isActive
                                                        ? "bg-secondary font-semibold text-foreground"
                                                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                                                }`}
                                            >
                                                <TabIcon className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                                                <span
                                                    className={`grid transition-[grid-template-columns,opacity] duration-200 ease-out motion-reduce:transition-none sm:grid-cols-[1fr] sm:opacity-100 ${
                                                        isActive
                                                            ? "grid-cols-[1fr] opacity-100"
                                                            : "grid-cols-[0fr] opacity-0"
                                                    }`}
                                                >
                                                    <span className="overflow-hidden whitespace-nowrap">
                                                        <span className="inline-flex items-center gap-1 pl-1.5">
                                                            <span>{tab.label}</span>
                                                            {tab.id === "screenshots" && screenshots.length > 0 && (
                                                                <span className="font-mono text-[10px] text-muted-foreground/70">
                                                                    ({screenshots.length})
                                                                </span>
                                                            )}
                                                        </span>
                                                    </span>
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Active tab content only — the identity block above is never repeated */}
                                {activeTab === "overview" && (
                                    <ul className="mb-[var(--density-space-4)] ml-5 list-disc list-outside space-y-[var(--density-space-2-5)] text-[length:var(--density-text-body-sm)] leading-relaxed text-foreground/90 marker:text-muted-foreground/60">
                                        {project.overview.map((desc, index) => (
                                            <li key={index}>
                                                <InlineText text={desc} />
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {activeTab === "screenshots" && (
                                    <div className="mb-8 min-w-0">
                                        <ScreenshotGallery
                                            screenshots={screenshots}
                                            note={project.screenshotNote}
                                        />
                                    </div>
                                )}

                                {activeTab === "architecture" && project.architecture && (
                                    <div className="mb-8 min-w-0">
                                        <ArchitectureDiagram
                                            architecture={project.architecture}
                                            accent={project.accent || "bg-foreground"}
                                        />
                                    </div>
                                )}

                                {activeTab === "caseStudy" && (
                                    <div className="mb-8 min-w-0">
                                        <ProjectCaseStudy caseStudy={project.caseStudy} />
                                    </div>
                                )}

                                <div className="flex w-full flex-wrap gap-[var(--density-space-3)] border-t border-border/50 pt-[var(--density-space-4)]">
                                    {source && (
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="h-9 gap-2 rounded-md bg-background px-4 text-xs font-medium transition-colors hover:bg-secondary"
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
                    </div>,
                    document.body
                )}
        </>
    );
};

export default ProjectCard;
