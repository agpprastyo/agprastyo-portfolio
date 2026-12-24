export const BentoCard = ({ 
    title, 
    badge,
    headerColor = "bg-[#18181b]", // solid header block
    headerTextColor = "text-[#f4f4f5]",
    badgeColor = "bg-[#27272a] text-[#a1a1aa]",
    cardBg = "bg-[#121215]",
    borderColor = "border-[#27272a]",
    accentBar = null, // e.g. "bg-[#e11d48]"
    children, 
    className = "",
    action = null,
    noPadding = false
}) => {
    return (
        <div 
            className={`bento-card h-full w-full rounded-none border-2 ${borderColor} ${cardBg} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden relative min-w-0 ${className}`}
        >
            {/* Optional Top Color Strip Accent */}
            {accentBar && <div className={`w-full h-1.5 ${accentBar} flex-shrink-0`} />}

            {/* Brutalist Header Block (acts as drag handle) */}
            <div className={`drag-handle cursor-grab active:cursor-grabbing px-3 py-2 border-b-2 ${borderColor} ${headerColor} ${headerTextColor} flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 flex-shrink-0 select-none font-mono`}>
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 pointer-events-none">
                    <span className="w-2.5 h-2.5 bg-black border border-white/40 inline-block shadow-[1px_1px_0px_0px_rgba(255,255,255,0.4)] flex-shrink-0" />
                    <span className="text-xs font-black tracking-wider uppercase leading-tight">
                        {title}
                    </span>
                    {badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 border border-black/30 uppercase whitespace-nowrap ${badgeColor}`}>
                            {badge}
                        </span>
                    )}
                </div>

                {action && (
                    <div 
                        className="flex max-w-full flex-wrap items-center gap-1.5 cursor-auto"
                        onMouseDown={(e) => e.stopPropagation()}
                    >
                        {action}
                    </div>
                )}
            </div>

            {/* Card Content Area */}
            <div className={`bento-card-content flex-1 min-h-0 min-w-0 overflow-auto custom-bento-scroll ${noPadding ? "" : "p-3.5"}`}>
                {children}
            </div>
        </div>
    );
};
