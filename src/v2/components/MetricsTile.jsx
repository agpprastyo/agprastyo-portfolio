import { BentoCard } from "./BentoCard";
import { Activity, Layers, Database, Zap, Cpu } from "lucide-react";

export const MetricsTile = () => {
    const metrics = [
        { label: "Platform Users", val: "10M+", sub: "High traffic", icon: Activity },
        { label: "Microservices", val: "18+", sub: "Go & Node.js", icon: Layers },
        { label: "Active Listings", val: "100K+", sub: "Query optimized", icon: Database },
        { label: "Uptime Focus", val: "99.9%", sub: "K8s GKE", icon: Zap }
    ];

    const techHighlights = [
        "Go (Golang)", "Fiber v3", "sqlc", "PostgreSQL",
        "Redis", "Docker", "Kubernetes", "ArgoCD", "WebSockets"
    ];

    return (
        <BentoCard 
            title="Production Scale" 
            badge="Audited"
        >
            <div className="flex flex-col h-full justify-between gap-2.5">
                {/* 4 Stat Boxes */}
                <div className="grid grid-cols-2 gap-2">
                    {metrics.map((m, i) => {
                        const Icon = m.icon;
                        return (
                            <div 
                                key={i}
                                className="p-2 rounded-lg bg-white/[0.025] border border-white/[0.05]"
                            >
                                <div className="flex items-center justify-between text-slate-500 mb-0.5">
                                    <span className="text-[10px] font-mono uppercase tracking-wider">{m.label}</span>
                                    <Icon className="w-3 h-3 text-slate-400" />
                                </div>
                                <div className="text-lg font-bold font-mono text-white leading-tight">
                                    {m.val}
                                </div>
                                <div className="text-[10px] text-slate-500 truncate">
                                    {m.sub}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Tech Badges */}
                <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                        <Cpu className="w-3 h-3 text-emerald-400" /> Core Technologies
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {techHighlights.map((t) => (
                            <span 
                                key={t}
                                className="px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-slate-300 text-[10px] font-mono"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </BentoCard>
    );
};
