import { useState } from "react";
import { BentoCard } from "./BentoCard";
import MermaidDiagram from "../../components/MermaidDiagram";

const charts = {
    pos: {
        title: "POS Kasir (Single-Port Go + Cache-Aside)",
        chart: `graph LR
    classDef default fill:#151821,stroke:#2a3040,stroke-width:1px,color:#d1d5db;
    Client["Client SPA"]
    Go["Go Fiber Binary"]
    Redis[("Redis Cache")]
    PG[("PostgreSQL")]

    Client -->|"HTTP API"| Go
    Client <-->|"WS Hub"| Go
    Go -->|"Cache-Aside"| Redis
    Go -->|"sqlc Query"| PG
`
    },
    kirimkarya: {
        title: "KirimKarya (Async Ingestion + Worker)",
        chart: `graph LR
    classDef default fill:#151821,stroke:#2a3040,stroke-width:1px,color:#d1d5db;
    Client["Client Upload"]
    Hono["Hono API Gateway"]
    Bull[("BullMQ Redis")]
    Worker["Image Worker"]
    S3[("S3 Storage")]

    Client --> Hono
    Hono -->|"Queue Job"| Bull
    Bull --> Worker
    Worker -->|"Save Asset"| S3
`
    }
};

export const ArchitectureTile = () => {
    const [selected, setSelected] = useState("pos");

    return (
        <BentoCard 
            title="Architecture Flow" 
            badge="Interactive Diagram" 
            action={
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setSelected("pos")}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                            selected === "pos"
                                ? "bg-white/10 text-white font-medium"
                                : "text-slate-500 hover:text-slate-300"
                        }`}
                    >
                        POS Kasir
                    </button>
                    <button
                        onClick={() => setSelected("kirimkarya")}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                            selected === "kirimkarya"
                                ? "bg-white/10 text-white font-medium"
                                : "text-slate-500 hover:text-slate-300"
                        }`}
                    >
                        KirimKarya
                    </button>
                </div>
            }
        >
            <div className="flex flex-col h-full justify-between">
                <div className="text-[11px] font-mono text-slate-500 mb-1">
                    System: <span className="text-slate-300">{charts[selected].title}</span>
                </div>
                <div className="flex-1 flex items-center justify-center overflow-hidden min-h-0 bg-[#0c0e14]/50 rounded-lg border border-white/[0.03] p-1">
                    <MermaidDiagram chart={charts[selected].chart} />
                </div>
            </div>
        </BentoCard>
    );
};
