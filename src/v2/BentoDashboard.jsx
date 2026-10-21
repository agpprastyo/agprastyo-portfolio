import { useState, useRef } from "react";
import ReactGridLayout, { useContainerWidth } from "react-grid-layout";
import "react-grid-layout/css/styles.css";

import { ProfileTile } from "./components/ProfileTile";
import { ProjectsTile } from "./components/ProjectsTile";
import { MetricsTile } from "./components/MetricsTile";
import { TerminalTile } from "./components/TerminalTile";
import { ArchitectureTile } from "./components/ArchitectureTile";
import { ConnectTile } from "./components/ConnectTile";
import { RotateCcw, Sparkles } from "lucide-react";

const DEFAULT_LAYOUT = [
    { i: "profile", x: 0, y: 0, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "projects", x: 4, y: 0, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "metrics", x: 8, y: 0, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "terminal", x: 0, y: 4, w: 5, h: 4, minW: 3, minH: 3 },
    { i: "architecture", x: 5, y: 4, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "connect", x: 9, y: 4, w: 3, h: 4, minW: 2, minH: 3 }
];

const STORAGE_KEY = "v2_bento_layout_grid";

export const BentoDashboard = () => {
    const gridContainerRef = useRef(null);
    const { width: containerWidth } = useContainerWidth({ elementRef: gridContainerRef });

    const [layout, setLayout] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : DEFAULT_LAYOUT;
        } catch {
            return DEFAULT_LAYOUT;
        }
    });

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
        <div className="w-screen h-screen overflow-hidden bg-[#090d16] text-white flex flex-col relative select-none">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Top Bar Navigation */}
            <header className="px-6 py-3 border-b border-white/5 flex items-center justify-between z-20 flex-shrink-0 bg-[#090d16]/70 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="font-mono text-sm font-bold tracking-tight text-white">
                        AGPRASTYO<span className="text-emerald-400">.OS</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-muted-foreground border border-white/10 hidden sm:inline-block">
                        v2.0 • Interactive Bento
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <div className="text-[11px] font-mono text-muted-foreground hidden md:flex items-center gap-1.5 bg-white/[0.02] px-2.5 py-1 rounded-full border border-white/5">
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        <span>Drag cards by header • Resize from corners</span>
                    </div>

                    <button
                        onClick={resetLayout}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-mono transition-colors"
                        title="Reset grid layout to default"
                    >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset Layout</span>
                    </button>
                </div>
            </header>

            {/* Draggable & Resizable Grid Canvas */}
            <main ref={gridContainerRef} className="flex-1 p-4 overflow-hidden relative z-10">
                {containerWidth > 0 && (
                    <ReactGridLayout
                        className="layout h-full"
                        layout={layout}
                        onLayoutChange={onLayoutChange}
                        cols={12}
                        width={containerWidth}
                        rowHeight={80}
                        draggableHandle=".drag-handle"
                        isResizable={true}
                        isDraggable={true}
                        margin={[14, 14]}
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
            </main>
        </div>
    );
};
