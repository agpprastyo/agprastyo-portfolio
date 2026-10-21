import { ProfileTile } from "./components/ProfileTile";
import { ProjectsTile } from "./components/ProjectsTile";
import { MetricsTile } from "./components/MetricsTile";
import { TerminalTile } from "./components/TerminalTile";
import { ArchitectureTile } from "./components/ArchitectureTile";
import { ConnectTile } from "./components/ConnectTile";

export const BentoDashboard = () => {
    return (
        <div className="w-screen h-screen overflow-hidden bg-[#090b10] text-slate-200 flex flex-col relative select-none font-sans">
            {/* Very Subtle Background Grid Pattern */}
            <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px),
                                      linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
                    backgroundSize: "32px 32px"
                }}
            />

            {/* Top Bar Navigation */}
            <header className="px-6 py-2.5 border-b border-white/[0.06] flex items-center justify-between z-20 flex-shrink-0 bg-[#090b10]/90 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-mono text-xs font-semibold tracking-wide text-white">
                        AGPRASTYO<span className="text-slate-500">.ENGINEERING</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                        v2.0 • Obsidian Bento
                    </span>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>HTTP 200 OK</span>
                    </div>
                    <span>|</span>
                    <span>100vh DENSE CANVAS</span>
                </div>
            </header>

            {/* True 1-Screen CSS Grid (Locked to 100% remaining height, zero window scroll) */}
            <main className="flex-1 p-3.5 sm:p-4 overflow-hidden relative z-10 grid grid-cols-12 grid-rows-2 gap-3 min-h-0">
                {/* Row 1 */}
                <div className="col-span-12 lg:col-span-4 min-h-0">
                    <ProfileTile />
                </div>
                <div className="col-span-12 lg:col-span-4 min-h-0">
                    <ProjectsTile />
                </div>
                <div className="col-span-12 lg:col-span-4 min-h-0">
                    <MetricsTile />
                </div>

                {/* Row 2 */}
                <div className="col-span-12 lg:col-span-4 min-h-0">
                    <TerminalTile />
                </div>
                <div className="col-span-12 lg:col-span-5 min-h-0">
                    <ArchitectureTile />
                </div>
                <div className="col-span-12 lg:col-span-3 min-h-0">
                    <ConnectTile />
                </div>
            </main>
        </div>
    );
};
