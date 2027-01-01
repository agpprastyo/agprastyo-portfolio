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
                <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-secondary/20 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-border/60 bg-background/70 px-3 py-3 sm:px-5">
                        <div className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md border border-border/70 bg-secondary/60 text-foreground/75">
                                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                    System flow
                                </p>
                                {name && (
                                    <h4 className="break-words text-[13px] font-semibold leading-snug text-foreground">
                                        {name}
                                    </h4>
                                )}
                            </div>
                        </div>
                        <div className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border border-border/70 bg-background px-2.5 py-1 font-mono text-[10px] font-medium text-muted-foreground">
                            <span className={`h-1.5 w-1.5 rounded-full ${accent}`} aria-hidden="true" />
                            <span>{layers.length} layers · top to bottom</span>
                        </div>
                    </div>

                    <div className="min-w-0 p-3 sm:p-5">
                        <div className="min-w-0">
                            {layers.map((layer, layerIndex) => {
                                const LayerIcon = LAYER_ICONS[layer.icon] || Server;
                                const nodes = layer.nodes || [];
                                const layerAccent = LAYER_ACCENTS[layerIndex % LAYER_ACCENTS.length];

                                return (
                                    <div
                                        key={layer.id || layer.title}
                                        className="min-w-0 animate-flow-fade-up"
                                        style={{ animationDelay: `${layerIndex * 90}ms` }}
                                    >
                                        <div
                                            data-architecture-layer="true"
                                            className="relative min-w-0 overflow-hidden rounded-lg border border-border bg-background shadow-sm"
                                        >
                                            <span
                                                className={`absolute inset-y-0 left-0 w-[3px] ${layerAccent.bar}`}
                                                aria-hidden="true"
                                            />
                                            <div className="grid min-w-0 grid-cols-1 gap-3 p-3 pl-4 sm:grid-cols-[minmax(140px,180px)_minmax(0,1fr)] sm:items-center sm:gap-4 sm:p-4 sm:pl-5">
                                                <div className="flex min-w-0 items-center gap-2.5">
                                                    <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border ${layerAccent.icon}`}>
                                                        <LayerIcon className="h-4 w-4" aria-hidden="true" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                                                            Layer {String(layerIndex + 1).padStart(2, "0")}
                                                        </p>
                                                        <h4 className="break-words text-[13px] font-semibold leading-snug text-foreground">
                                                            {layer.title}
                                                        </h4>
                                                    </div>
                                                </div>

                                                <ul className="grid min-w-0 grid-cols-1 min-[420px]:grid-cols-2 gap-1.5">
                                                    {nodes.map((node) => (
                                                        <li
                                                            key={node.title}
                                                            data-architecture-node="true"
                                                            title={node.detail || node.title}
                                                            className="flex min-w-0 items-start gap-2 rounded-md border border-border/70 bg-secondary/40 px-2.5 py-2 shadow-xs transition-colors hover:border-border hover:bg-secondary/70 dark:bg-secondary/60"
                                                        >
                                                            <span
                                                                className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${layerAccent.bar}`}
                                                                aria-hidden="true"
                                                            />
                                                            <span className="min-w-0 break-words text-[12px] font-medium leading-snug text-foreground">
                                                                {node.title}
                                                                {node.detail && (
                                                                    <span className="sr-only">: {node.detail}</span>
                                                                )}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        {layerIndex < layers.length - 1 && (
                                            <div className="flex min-w-0 justify-center py-1.5">
                                                <div className="relative flex h-9 w-full min-w-0 items-center justify-center">
                                                    <span
                                                        className="absolute left-1/2 top-0 h-full -translate-x-1/2 border-l border-dashed border-border"
                                                        aria-hidden="true"
                                                    />
                                                    <span
                                                        data-architecture-flow-dot="true"
                                                        aria-hidden="true"
                                                        className={`animate-flow-dot absolute left-1/2 top-0 block h-1.5 w-1.5 rounded-full ${layerAccent.bar} shadow-sm`}
                                                    />
                                                    <span
                                                        data-architecture-link="true"
                                                        className="relative z-10 inline-flex max-w-[calc(100%-0.5rem)] items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-medium text-foreground/80 shadow-sm"
                                                    >
                                                        <ArrowDown className="h-3 w-3 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                                                        <span className="truncate">{links[layerIndex]?.label || "next"}</span>
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {steps.length > 0 && (
                <div className="min-w-0 rounded-xl border border-border bg-secondary/20 p-3 shadow-sm dark:bg-secondary/40 sm:p-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            In one request
                        </p>
                        <span className="font-mono text-[10px] text-muted-foreground">
                            {steps.length} steps
                        </span>
                    </div>
                    <ol className="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-2">
                        {steps.map((step, index) => (
                            <li
                                key={index}
                                className="flex min-w-0 items-start gap-2 rounded-md border border-border/70 bg-background px-3 py-2 shadow-sm dark:border-foreground/20 dark:bg-secondary/70"
                            >
                                <span className="mt-0.5 inline-flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full border border-border bg-secondary/70 font-mono text-[10px] font-semibold text-foreground/85 dark:bg-background">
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
