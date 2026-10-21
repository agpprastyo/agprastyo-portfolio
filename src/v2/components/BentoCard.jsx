export const BentoCard = ({ 
    title, 
    badge,
    children, 
    className = "",
    action = null,
    noPadding = false
}) => {
    return (
        <div 
            className={`h-full w-full rounded-xl border border-white/[0.08] bg-[#0f1219]/90 backdrop-blur-md shadow-lg flex flex-col overflow-hidden hover:border-white/[0.14] transition-colors duration-200 group ${className}`}
        >
            {/* Header */}
            <div className="px-3.5 py-2 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0 bg-white/[0.015] select-none">
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
                    <span className="text-[11px] font-mono font-medium tracking-wider text-slate-300 uppercase">
                        {title}
                    </span>
                    {badge && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-slate-400 border border-white/[0.06]">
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

            {/* Body */}
            <div className={`flex-1 overflow-hidden flex flex-col ${noPadding ? "" : "p-3.5"}`}>
                {children}
            </div>
        </div>
    );
};
