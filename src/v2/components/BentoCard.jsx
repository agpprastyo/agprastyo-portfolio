import { GripVertical } from "lucide-react";

export const BentoCard = ({ 
    title, 
    badge,
    accent = "blue", // "emerald" | "blue" | "amber" | "purple" | "cyan" | "rose"
    children, 
    className = "",
    action = null
}) => {
    const accentStyles = {
        emerald: {
            border: "border-emerald-500/30 hover:border-emerald-500/50",
            glow: "bg-emerald-500/5",
            dot: "bg-emerald-400",
            badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
        },
        blue: {
            border: "border-sky-500/30 hover:border-sky-500/50",
            glow: "bg-sky-500/5",
            dot: "bg-sky-400",
            badge: "bg-sky-500/10 text-sky-400 border-sky-500/20"
        },
        amber: {
            border: "border-amber-500/30 hover:border-amber-500/50",
            glow: "bg-amber-500/5",
            dot: "bg-amber-400",
            badge: "bg-amber-500/10 text-amber-400 border-amber-500/20"
        },
        purple: {
            border: "border-purple-500/30 hover:border-purple-500/50",
            glow: "bg-purple-500/5",
            dot: "bg-purple-400",
            badge: "bg-purple-500/10 text-purple-400 border-purple-500/20"
        },
        cyan: {
            border: "border-cyan-500/30 hover:border-cyan-500/50",
            glow: "bg-cyan-500/5",
            dot: "bg-cyan-400",
            badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
        },
        slate: {
            border: "border-white/10 hover:border-white/20",
            glow: "bg-white/5",
            dot: "bg-slate-400",
            badge: "bg-white/10 text-slate-300 border-white/10"
        }
    };

    const style = accentStyles[accent] || accentStyles.blue;

    return (
        <div 
            className={`h-full w-full rounded-2xl border backdrop-blur-xl bg-[#0e131f]/80 ${style.border} ${style.glow} shadow-xl flex flex-col overflow-hidden transition-all duration-200 group relative ${className}`}
        >
            {/* Bento Card Header / Drag Handle */}
            <div className="px-4 py-2.5 border-b border-white/5 flex items-center justify-between flex-shrink-0 select-none bg-white/[0.02]">
                <div className="flex items-center gap-2">
                    {/* Drag Handle */}
                    <div className="drag-handle cursor-grab active:cursor-grabbing p-1 -ml-1 text-muted-foreground/40 hover:text-white/80 transition-colors rounded">
                        <GripVertical className="w-3.5 h-3.5" />
                    </div>
                    <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                    <span className="text-xs font-semibold tracking-wide text-white/90 uppercase font-mono">
                        {title}
                    </span>
                    {badge && (
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${style.badge}`}>
                            {badge}
                        </span>
                    )}
                </div>

                {action && (
                    <div className="flex items-center gap-1.5">
                        {action}
                    </div>
                )}
            </div>

            {/* Bento Card Body */}
            <div className="flex-1 p-4 overflow-auto custom-bento-scroll">
                {children}
            </div>
        </div>
    );
};
