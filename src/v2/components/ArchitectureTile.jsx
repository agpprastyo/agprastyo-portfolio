import { Suspense, lazy, useState } from "react";
import { BentoCard } from "./BentoCard";

const MermaidDiagram = lazy(() => import("../../components/MermaidDiagram"));

const charts = {
    pos: {
        title: "POS KASIR (SINGLE-PORT GO + CACHE-ASIDE)",
        chart: `graph LR
    classDef default fill:#18181b,stroke:#52525b,stroke-width:2px,color:#f4f4f5;
    Client["CLIENT SPA"]
    Go["GO FIBER V3"]
    Redis[("REDIS CACHE")]
    PG[("POSTGRESQL")]

    Client -->|"HTTP REST"| Go
    Client <-->|"WS HUB"| Go
    Go -->|"CACHE-ASIDE"| Redis
    Go -->|"SQLC QUERY"| PG
`
    },
    kirimkarya: {
        title: "KIRIMKARYA (ASYNC WORKER PIPELINE)",
        chart: `graph LR
    classDef default fill:#18181b,stroke:#52525b,stroke-width:2px,color:#f4f4f5;
    Client["CLIENT UPLOAD"]
    Hono["HONO GATEWAY"]
    Bull[("BULLMQ REDIS")]
    Worker["IMAGE WORKER"]
    S3[("S3 BUCKET")]

    Client --> Hono
    Hono -->|"QUEUE TASK"| Bull
    Bull --> Worker
    Worker -->|"STORE ASSET"| S3
`
    }
};

export const ArchitectureTile = () => {
    const [selected, setSelected] = useState("pos");

    return (
        <BentoCard 
            title="SYSTEM_ARCHITECTURE // 05" 
            badge="DATAFLOW"
            headerColor="bg-[#38bdf8]" // Cyber Cyan/Blue
            headerTextColor="text-black"
            badgeColor="bg-black text-[#38bdf8]"
            borderColor="border-[#27272a]"
            cardBg="bg-[#121216]"
            action={
                <div className="flex items-center gap-1 font-mono">
                    <button
                        onClick={() => setSelected("pos")}
                        className={`px-2 py-0.5 text-[10px] font-bold uppercase transition-all ${
                            selected === "pos"
                                ? "bg-black text-white shadow-[1px_1px_0px_0px_#ffffff]"
                                : "bg-black/20 text-black hover:bg-black/40"
                        }`}
                    >
                        POS KASIR
                    </button>
                    <button
                        onClick={() => setSelected("kirimkarya")}
                        className={`px-2 py-0.5 text-[10px] font-bold uppercase transition-all ${
                            selected === "kirimkarya"
                                ? "bg-black text-white shadow-[1px_1px_0px_0px_#ffffff]"
                                : "bg-black/20 text-black hover:bg-black/40"
                        }`}
                    >
                        KIRIMKARYA
                    </button>
                </div>
            }
        >
            <div className="flex flex-col h-full justify-between font-mono">
                <div className="text-[10px] uppercase font-bold text-zinc-400 mb-1 flex items-center justify-between">
                    <span>FLOW: <span className="text-[#38bdf8]">{charts[selected].title}</span></span>
                    <span className="text-zinc-600">{"// MERMAID SVG"}</span>
                </div>
                <div className="flex-1 flex items-center justify-center overflow-hidden min-h-0 bg-black/60 border border-zinc-800 p-2 shadow-inner">
                    <Suspense fallback={<div className="text-xs text-zinc-500 font-mono">Loading diagram...</div>}>
                        <MermaidDiagram chart={charts[selected].chart} />
                    </Suspense>
                </div>
            </div>
        </BentoCard>
    );
};
