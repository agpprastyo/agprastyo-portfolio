import { BentoCard } from "./BentoCard";
import { Activity, Layers, Database, Zap, Cpu } from "lucide-react";

export const MetricsTile = () => {
    const metrics = [
        { label: "Platform Users", val: "10M+", sub: "High traffic production", icon: Activity, color: "text-emerald-400" },
        { label: "Microservices", val: "18+", sub: "Go & Node.js ecosystem", icon: Layers, color: "text-sky-400" },
        { label: "Active Listings", val: "100K+", sub: "Optimized DB queries", icon: Database, color: "text-amber-400" },
        { label: "Uptime Focus", val: "99.9%", sub: "K8s GKE & GitOps", icon: Zap, color: "text-purple-400" }
    ];

    const techHighlights = [
        { name: "Go (Golang)", category: "Core Language" },
        { name: "Fiber v3", category: "Web Framework" },
        { name: "sqlc", category: "Type-safe SQL" },
        { name: "PostgreSQL", category: "Primary DB" },
        { name: "Redis", category: "Cache Layer" },
        { name: "Docker & K8s", category: "Deployment" },
        { name: "ArgoCD", category: "GitOps" },
        { name: "WebSockets", category: "Real-time" }
    ];

    return (
        <BentoCard 
            id="metrics" 
            title="Production Metrics & Stack" 
            badge="Audited" 
            accent="amber"
        >
            <div className="flex flex-col h-full justify-between gap-3">
                {/* 4 Stat Boxes */}
                <div className="grid grid-cols-2 gap-2">
                    {metrics.map((m, i) => {
                        const Icon = m.icon;
                        return (
                            <div 
                                key={i}
                                className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors"
                            >
                                <div className="flex items-center justify-between text-muted-foreground/80 mb-1">
                                    <span className="text-[10px] font-mono tracking-wider uppercase">{m.label}</span>
                                    <Icon className={`w-3.5 h-3.5 ${m.color}`} />
                                </div>
                                <div className="text-xl font-bold font-mono text-white">
                                    {m.val}
                                </div>
                                <div className="text-[10px] text-muted-foreground/70 truncate">
                                    {m.sub}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Tech Badges Grid */}
                <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground/80 mb-1.5 flex items-center gap-1.5">
                        <Cpu className="w-3 h-3 text-amber-400" /> Core Tech Stack
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {techHighlights.map((t) => (
                            <span 
                                key={t.name}
                                className="px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300/90 text-[10px] font-mono"
                            >
                                {t.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </BentoCard>
    );
};
