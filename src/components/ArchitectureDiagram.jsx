import { ArrowDown, ChartColumn, Cloud, Database, Layers, Monitor, Server } from "lucide-react";

const LAYER_ICONS = {
    monitor: Monitor,
    cloud: Cloud,
    database: Database,
    server: Server,
    layers: Layers,
    chart: ChartColumn
};

const LAYER_ACCENTS = [
    {
        bar: "bg-sky-500 dark:bg-sky-400",
        icon: "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:border-sky-400/40 dark:bg-sky-400/10 dark:text-sky-300"
    },
    {
        bar: "bg-amber-500 dark:bg-amber-400",
        icon: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300"
    },
    {
        bar: "bg-emerald-500 dark:bg-emerald-400",
        icon: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-300"
    },
    {
        bar: "bg-violet-500 dark:bg-violet-400",
        icon: "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:border-violet-400/40 dark:bg-violet-400/10 dark:text-violet-300"
    },
    {
        bar: "bg-rose-500 dark:bg-rose-400",
        icon: "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/10 dark:text-rose-300"
    }
];

const getNodeGridClass = (count) => {
    if (count >= 3) return "grid-cols-1 min-[420px]:grid-cols-2";
    if (count === 2) return "grid-cols-1 min-[420px]:grid-cols-2";
    return "grid-cols-1";
};

const getStepGridClass = (count) => (count >= 3 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1");

const ArchitectureDiagram = ({ architecture, accent = "bg-foreground" }) => {
    if (!architecture) return null;

    const { name, description, layers = [], links = [], steps = [] } = architecture;

    return (
        <div data-architecture-diagram="true" className="min-w-0 space-y-5">
            {description && (
                <p className="text-[length:var(--density-text-body-sm)] leading-7 text-foreground/80">
                    {description}
                </p>
            )}

            {layers.length > 0 && (
                <div className="min-w-0 rounded-xl border border-border bg-secondary/30 p-3 shadow-sm sm:p-5">
                    <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                        <div className="min-w-0">
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground/90">
                                Architecture map
                            </p>
                            {name && (
                                <h4 className="mt-0.5 text-sm font-semibold text-foreground">{name}</h4>
                            )}
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-foreground/90">
                            <span className={`h-2.5 w-2.5 rounded-full ${accent}`} aria-hidden="true" />
                            <span>read top to bottom</span>
                        </div>
                    </div>

                    <div className="min-w-0">
                        {layers.map((layer, layerIndex) => {
                            const LayerIcon = LAYER_ICONS[layer.icon] || Server;
                            const nodes = layer.nodes || [];
                            const layerAccent = LAYER_ACCENTS[layerIndex % LAYER_ACCENTS.length];

                            return (
                                <div
                                    key={layer.id || layer.title}
                                    className="min-w-0 animate-flow-fade-up"
                                    style={{ animationDelay: `${layerIndex * 100}ms` }}
                                >
                                    <div data-architecture-layer="true" className="relative overflow-hidden rounded-lg border border-border bg-background p-3 pl-4 shadow-sm dark:bg-secondary/50 sm:p-4 sm:pl-5">
                                        <span
                                            className={`absolute inset-y-0 left-0 w-[3px] ${layerAccent.bar}`}
                                            aria-hidden="true"
                                        />
                                        <div className="mb-3 flex items-center gap-2">
                                            <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border ${layerAccent.icon}`}>
                                                <LayerIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                            </span>
                                            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
                                                {layer.title}
                                            </h4>
                                        </div>

                                        <ul className={`grid min-w-0 gap-2 ${getNodeGridClass(nodes.length)}`}>
                                            {nodes.map((node) => (
                                                <li
                                                    key={node.title}
                                                    data-architecture-node="true"
                                                    className="min-w-0 rounded-md border border-border bg-secondary/50 px-3 py-2.5 shadow-sm dark:bg-secondary/90"
                                                >
                                                    <p className="break-words text-[13px] font-semibold leading-snug text-foreground">
                                                        {node.title}
                                                    </p>
                                                    {node.detail && (
                                                        <p className="mt-1 break-words font-mono text-xs leading-snug text-foreground/75">
                                                            {node.detail}
                                                        </p>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {layerIndex < layers.length - 1 && (
                                        <div className="relative flex flex-col items-center py-1.5">
                                            <span className="h-3 border-l border-foreground/40" aria-hidden="true" />
                                            <span data-architecture-link="true" className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/80 shadow-sm">
                                                <ArrowDown className="h-3.5 w-3.5 flex-shrink-0 text-foreground/70" aria-hidden="true" />
                                                <span>{links[layerIndex]?.label || "next"}</span>
                                            </span>
                                            <span className="h-3 border-l border-foreground/40" aria-hidden="true" />
                                            <span
                                                data-architecture-flow-dot="true"
                                                aria-hidden="true"
                                                className={`animate-flow-dot block absolute -top-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full ${layerAccent.bar}`}
                                            />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {steps.length > 0 && (
                <div className="min-w-0 rounded-xl border border-border bg-secondary/30 p-3 shadow-sm dark:bg-secondary/40 sm:p-4">
                    <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground/80">
                        In one request
                    </p>
                    <ol className={`grid min-w-0 gap-2 ${getStepGridClass(steps.length)}`}>
                        {steps.map((step, index) => (
                            <li
                                key={index}
                                className="flex min-w-0 items-start gap-2 rounded-md border border-border bg-background px-3 py-2 shadow-sm dark:border-foreground/20 dark:bg-secondary/70"
                            >
                                <span className="mt-0.5 inline-flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full border border-border bg-secondary/70 font-mono text-[11px] font-semibold text-foreground/85 dark:bg-background">
                                    {index + 1}
                                </span>
                                <span className="min-w-0 text-[12px] leading-snug text-foreground/90">
                                    {step}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            )}
        </div>
    );
};

export default ArchitectureDiagram;
