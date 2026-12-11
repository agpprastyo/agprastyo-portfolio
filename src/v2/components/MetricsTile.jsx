import { BentoCard } from "./BentoCard";
import { Cpu } from "lucide-react";

export const MetricsTile = () => {
    const stats = [
        { num: "10M+", label: "USERS SERVED", desc: "Production traffic", border: "border-[#38bdf8]" },
        { num: "18+", label: "SERVICES", desc: "Go & Node.js ecosystem", border: "border-[#a3e635]" },
        { num: "100K+", label: "LISTINGS", desc: "Redis cache & sqlc", border: "border-[#fb923c]" },
        { num: "99.9%", label: "RELIABILITY", desc: "K8s GKE & GitOps", border: "border-[#e879f9]" },
    ];

    const techPills = [
        { name: "Go (Golang)", highlight: true },
        { name: "Fiber v3", highlight: true },
        { name: "Node.js", highlight: false },
        { name: "sqlc", highlight: true },
        { name: "PostgreSQL", highlight: false },
        { name: "Redis", highlight: true },
        { name: "Docker", highlight: false },
        { name: "Kubernetes (GKE)", highlight: true },
        { name: "ArgoCD", highlight: false },
        { name: "WebSockets", highlight: false },
        { name: "Tailscale", highlight: false }
    ];

    return (
        <BentoCard 
            title="TELEMETRY & STACK // 03" 
            badge="VERIFIED"
            headerColor="bg-[#fb923c]" // Terracotta Orange
            headerTextColor="text-black"
            badgeColor="bg-black text-[#fb923c]"
            borderColor="border-[#27272a]"
            cardBg="bg-[#141417]"
        >
            <div className="flex flex-col h-full justify-between gap-2.5 font-mono">
                {/* 4 Brutalist Stat Counters */}
                <div className="grid grid-cols-2 gap-2">
                    {stats.map((s, idx) => (
                        <div 
                            key={idx}
                            className={`p-2 bg-black/60 border-l-4 ${s.border} border-t border-r border-b border-zinc-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}
                        >
                            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{s.label}</div>
                            <div className="text-xl font-black text-white leading-tight">{s.num}</div>
                            <div className="text-[10px] text-zinc-400 font-sans">{s.desc}</div>
                        </div>
                    ))}
                </div>

                {/* Tech Pills */}
                <div>
                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <Cpu className="w-3 h-3 text-[#fb923c]" /> SYSTEM REPERTOIRE
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {techPills.map((t, i) => (
                            <span 
                                key={i}
                                className={`px-1.5 py-0.5 text-[10px] font-bold uppercase border ${
                                    t.highlight
                                        ? "bg-zinc-900 border-[#fb923c] text-[#fb923c]"
                                        : "bg-black border-zinc-800 text-zinc-400"
                                }`}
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
