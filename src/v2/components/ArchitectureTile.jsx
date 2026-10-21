import { useState } from "react";
import { BentoCard } from "./BentoCard";
import MermaidDiagram from "../../components/MermaidDiagram";

const charts = {
    pos: {
        title: "POS Kasir (Go & Redis)",
        chart: `graph LR
    subgraph Client ["Client"]
        A["SPA / Terminal"]
    end
    subgraph GoService ["Go Fiber Binary"]
        B["API Gateway"]
        C["WS Hub"]
    end
    subgraph Storage ["Data Layer"]
        D[("Redis Cache")]
        E[("PostgreSQL")]
    end
    A -->|"HTTP"| B
    A <-->|"WS"| C
    B -->|"Cache-Aside"| D
    B -->|"sqlc Queries"| E
`
    },
    kirimkarya: {
        title: "KirimKarya (Async Pipeline)",
        chart: `graph LR
    subgraph Ingest ["Client"]
        U["Upload Photo"]
    end
    subgraph API ["Hono Gateway"]
        H["Better Auth & Validation"]
    end
    subgraph QueueWorker ["Workers"]
        Q[("BullMQ Redis")]
        W["Image Resizer"]
    end
    subgraph Data ["Storage"]
        S3[("S3 Storage")]
        DB[("PostgreSQL")]
    end
    U --> H
    H --> Q
    Q --> W
    W --> S3
    W --> DB
`
    }
};

export const ArchitectureTile = () => {
    const [selected, setSelected] = useState("pos");

    return (
        <BentoCard 
            id="architecture" 
            title="System Architecture Flow" 
            badge="Live Mermaid" 
            accent="purple"
            action={
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setSelected("pos")}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                            selected === "pos"
                                ? "bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30"
                                : "text-muted-foreground/60 hover:text-white"
                        }`}
                    >
                        POS
                    </button>
                    <button
                        onClick={() => setSelected("kirimkarya")}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                            selected === "kirimkarya"
                                ? "bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30"
                                : "text-muted-foreground/60 hover:text-white"
                        }`}
                    >
                        KirimKarya
                    </button>
                </div>
            }
        >
            <div className="flex flex-col h-full justify-between">
                <div className="text-[11px] font-mono text-muted-foreground mb-1">
                    Active Diagram: <span className="text-purple-300 font-medium">{charts[selected].title}</span>
                </div>
                <div className="flex-1 flex items-center justify-center overflow-hidden">
                    <MermaidDiagram chart={charts[selected].chart} />
                </div>
            </div>
        </BentoCard>
    );
};
