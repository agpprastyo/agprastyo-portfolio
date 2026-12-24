import { useState, useEffect } from "react";
import ReactGridLayout, { useContainerWidth } from "react-grid-layout";
import "react-grid-layout/css/styles.css";

import { ProfileTile } from "./components/ProfileTile";
import { ProjectsTile } from "./components/ProjectsTile";
import { MetricsTile } from "./components/MetricsTile";
import { TerminalTile } from "./components/TerminalTile";
import { ArchitectureTile } from "./components/ArchitectureTile";
import { ConnectTile } from "./components/ConnectTile";
import { RotateCcw, Move, Maximize2 } from "lucide-react";

const DEFAULT_LAYOUT = [
    { i: "profile", x: 0, y: 0, w: 4, h: 5, minW: 3, minH: 3 },
    { i: "projects", x: 4, y: 0, w: 4, h: 5, minW: 3, minH: 3 },
    { i: "metrics", x: 8, y: 0, w: 4, h: 5, minW: 3, minH: 3 },
    { i: "terminal", x: 0, y: 5, w: 4, h: 5, minW: 3, minH: 3 },
    { i: "architecture", x: 4, y: 5, w: 5, h: 5, minW: 3, minH: 3 },
    { i: "connect", x: 9, y: 5, w: 3, h: 5, minW: 2, minH: 3 }
];

const STORAGE_KEY = "v2_neo_bento_layout";

const MOBILE_QUERY = "(max-width: 1023px)";

const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== "undefined" ? window.matchMedia(MOBILE_QUERY).matches : false
    );

    useEffect(() => {
        const media = window.matchMedia(MOBILE_QUERY);
        const update = () => setIsMobile(media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    return isMobile;
};

export const BentoDashboard = () => {
    const { width: containerWidth, containerRef } = useContainerWidth({ initialWidth: 1920 });
    const isMobile = useIsMobile();
    const [rowHeight, setRowHeight] = useState(60);

    const [layout, setLayout] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : DEFAULT_LAYOUT;
        } catch {
            return DEFAULT_LAYOUT;
        }
    });

    // Automatically calculate dynamic rowHeight so 10 rows fit EXACTLY in the viewport
    useEffect(() => {
        if (isMobile) return;
        const updateHeight = () => {
            if (containerRef.current) {
                const totalAvailableHeight = containerRef.current.clientHeight;
                // 10 grid rows + 9 gaps of 12px
                const calculatedRowHeight = Math.max(35, Math.floor((totalAvailableHeight - (10 * 12)) / 10));
                setRowHeight(calculatedRowHeight);
            }
        };

        updateHeight();
        window.addEventListener("resize", updateHeight);
        return () => window.removeEventListener("resize", updateHeight);
    }, [containerRef, isMobile]);

    const onLayoutChange = (newLayout) => {
        setLayout(newLayout);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newLayout));
        } catch (e) {
            console.error(e);
        }
    };

    const resetLayout = () => {
        setLayout(DEFAULT_LAYOUT);
        localStorage.removeItem(STORAGE_KEY);
    };

    return (
        <div className={`w-screen bg-[#0c0c0e] text-zinc-100 flex flex-col relative select-none font-sans ${isMobile ? "min-h-screen" : "h-screen overflow-hidden"}`}>
            {/* Neo-Tokyo Grid Pattern */}
            <div 
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #a3e635 1px, transparent 1px),
                                      linear-gradient(to bottom, #a3e635 1px, transparent 1px)`,
                    backgroundSize: "40px 40px"
                }}
            />

            {/* Neo-Brutalist Top Status Bar */}
            <header className="px-3 sm:px-5 py-2 bg-black border-b-2 border-zinc-800 flex flex-wrap items-center justify-between gap-2 z-20 flex-shrink-0 font-mono shadow-[0_2px_0_0_rgba(0,0,0,1)]">
                <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
                    <span className="w-3 h-3 bg-[#a3e635] border border-black inline-block shadow-[1px_1px_0px_0px_#ffffff] flex-shrink-0" />
                    <span className="text-[11px] sm:text-xs font-black tracking-wider sm:tracking-widest text-white uppercase truncate">
                        AGPRASTYO<span className="text-[#a3e635]">://BACKEND-OS</span>
                    </span>
                    <span className="px-2 py-0.5 bg-zinc-900 text-[#a3e635] border border-zinc-700 text-[10px] font-bold uppercase hidden sm:inline-block">
                        {isMobile ? "STACKED" : "RESIZABLE GRID"}
                    </span>
                </div>

                <div className="flex items-center gap-4 text-xs font-bold">
                    {!isMobile && (
                        <div className="hidden md:flex items-center gap-3 text-zinc-400 text-[11px]">
                            <span className="flex items-center gap-1 text-[#a3e635]">
                                <Move className="w-3 h-3" /> DRAG HEADER
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1 text-[#38bdf8]">
                                <Maximize2 className="w-3 h-3" /> RESIZE CORNER
                            </span>
                        </div>
                    )}

                    {!isMobile && (
                        <button
                            onClick={resetLayout}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-900 hover:bg-white hover:text-black text-zinc-300 border border-zinc-700 text-[10px] font-mono font-bold uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            title="Reset grid layout"
                        >
                            <RotateCcw className="w-3 h-3" />
                            <span>RESET</span>
                        </button>
                    )}
                </div>
            </header>

            {/* Draggable & Resizable Grid Canvas (desktop) / Stacked feed (mobile & tablet) */}
            <main
                ref={containerRef}
                className={`w-full flex-1 relative z-10 ${
                    isMobile
                        ? "overflow-x-hidden overflow-y-visible p-2.5 sm:p-3 space-y-3"
                        : "p-2 sm:p-3 overflow-hidden"
                }`}
            >
                {isMobile ? (
                    <div className="flex flex-col gap-3 min-w-0">
                        <ProfileTile />
                        <ProjectsTile />
                        <ArchitectureTile />
                        <MetricsTile />
                        <TerminalTile />
                        <ConnectTile />
                    </div>
                ) : containerWidth > 0 && (
                    <ReactGridLayout
                        className="layout w-full h-full"
                        layout={layout}
                        onLayoutChange={onLayoutChange}
                        cols={12}
                        width={containerWidth}
                        rowHeight={rowHeight}
                        draggableHandle=".drag-handle"
                        isResizable={true}
                        isDraggable={true}
                        margin={[10, 10]}
                        containerPadding={[0, 0]}
                        useCSSTransforms={true}
                    >
                        <div key="profile">
                            <ProfileTile />
                        </div>
                        <div key="projects">
                            <ProjectsTile />
                        </div>
                        <div key="metrics">
                            <MetricsTile />
                        </div>
                        <div key="terminal">
                            <TerminalTile />
                        </div>
                        <div key="architecture">
                            <ArchitectureTile />
                        </div>
                        <div key="connect">
                            <ConnectTile />
                        </div>
                    </ReactGridLayout>
                )}
                {/* Spacer keeps stacked cards clear of the fixed bottom fade on mobile */}
                {isMobile && <div className="h-2" aria-hidden="true" />}
            </main>
        </div>
    );
};
