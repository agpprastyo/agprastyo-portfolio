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
            className={`h-full w-full rounded-none border-2 ${borderColor} ${cardBg} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden relative ${className}`}
        >
            {/* Optional Top Color Strip Accent */}
            {accentBar && <div className={`w-full h-1.5 ${accentBar} flex-shrink-0`} />}

            {/* Brutalist Header Block (acts as drag handle) */}
            <div className={`drag-handle cursor-grab active:cursor-grabbing px-3 py-2 border-b-2 ${borderColor} ${headerColor} ${headerTextColor} flex items-center justify-between flex-shrink-0 select-none font-mono`}>
                <div className="flex items-center gap-2 pointer-events-none">
                    <span className="w-2.5 h-2.5 bg-black border border-white/40 inline-block shadow-[1px_1px_0px_0px_rgba(255,255,255,0.4)]" />
                    <span className="text-xs font-black tracking-wider uppercase">
                        {title}
                    </span>
                    {badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 border border-black/30 uppercase ${badgeColor}`}>
                            {badge}
                        </span>
                    )}
                </div>

                {action && (
                    <div 
                        className="flex items-center gap-1.5 cursor-auto"
                        onMouseDown={(e) => e.stopPropagation()}
                    >
                        {action}
                    </div>
                )}
            </div>

            {/* Card Content Area */}
            <div className={`flex-1 overflow-auto custom-bento-scroll ${noPadding ? "" : "p-3.5"}`}>
                {children}
            </div>
        </div>
    );
};
