import { ArrowDown, ChartColumn, Cloud, Database, Layers, Monitor, Server } from "lucide-react";

const LAYER_ICONS = {
    monitor: Monitor,
    cloud: Cloud,
    database: Database,
    server: Server,
    layers: Layers,
    chart: ChartColumn
};

const getNodeGridClass = (count) => {
    if (count >= 4) return "grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4";
    if (count === 3) return "grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3";
    if (count === 2) return "grid-cols-1 min-[420px]:grid-cols-2";
    return "grid-cols-1";
};

const getStepGridClass = (count) =>
    count >= 5 ? "sm:grid-cols-2 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-4";

const ArchitectureDiagram = ({ architecture, accent = "bg-foreground" }) => {
    if (!architecture) return null;

    const { name, description, layers = [], links = [], steps = [] } = architecture;

    return (
        <div className="min-w-0 space-y-5">
            {description && (
                <p className="max-w-[72ch] text-[14px] leading-7 text-foreground/80">
                    {description}
                </p>
            )}

            {layers.length > 0 && (
                <div className="min-w-0 rounded-xl border border-border/60 bg-secondary/20 p-3 sm:p-5">
                    <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                        <div className="min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                Architecture map
                            </p>
                            {name && (
                                <h4 className="mt-0.5 text-sm font-semibold text-foreground">{name}</h4>
                            )}
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                            <span className={`h-2 w-2 rounded-full ${accent}`} aria-hidden="true" />
                            <span>read top to bottom</span>
                        </div>
                    </div>

                    <div className="min-w-0">
                        {layers.map((layer, layerIndex) => {
                            const LayerIcon = LAYER_ICONS[layer.icon] || Server;
                            const nodes = layer.nodes || [];

                            return (
                                <div key={layer.id || layer.title} className="min-w-0">
                                    <div className="rounded-lg border border-border/70 bg-background p-3 shadow-sm sm:p-4">
                                        <div className="mb-3 flex items-center gap-2">
                                            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border border-border/60 bg-secondary/60 text-muted-foreground">
                                                <LayerIcon className="h-3.5 w-3.5" />
                                            </span>
                                            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                                {layer.title}
                                            </h4>
                                        </div>

                                        <ul className={`grid min-w-0 gap-2 ${getNodeGridClass(nodes.length)}`}>
                                            {nodes.map((node) => (
                                                <li
                                                    key={node.title}
                                                    className="min-w-0 rounded-md border border-border/60 bg-secondary/15 px-3 py-2.5"
                                                >
                                                    <p className="text-[13px] font-semibold leading-snug text-foreground">
                                                        {node.title}
                                                    </p>
                                                    {node.detail && (
                                                        <p className="mt-1 break-words font-mono text-[10.5px] leading-relaxed text-muted-foreground">
                                                            {node.detail}
                                                        </p>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {layerIndex < layers.length - 1 && (
                                        <div className="flex flex-col items-center py-1.5">
                                            <span className="h-2.5 w-px bg-border" aria-hidden="true" />
                                            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background px-2.5 py-1 font-mono text-[10px] text-muted-foreground shadow-sm">
                                                <ArrowDown className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
                                                <span>{links[layerIndex]?.label || "next"}</span>
                                            </span>
                                            <span className="h-2.5 w-px bg-border" aria-hidden="true" />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {steps.length > 0 && (
                <div className="min-w-0 rounded-xl border border-border/60 bg-background p-3 sm:p-4">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        In one request
                    </p>
                    <ol className={`grid min-w-0 gap-2 ${getStepGridClass(steps.length)}`}>
                        {steps.map((step, index) => (
                            <li
                                key={index}
                                className="flex min-w-0 items-start gap-2 rounded-md border border-border/60 bg-secondary/20 px-3 py-2"
                            >
                                <span className="mt-0.5 inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border border-border/60 bg-background font-mono text-[10px] font-semibold text-muted-foreground">
                                    {index + 1}
                                </span>
                                <span className="min-w-0 text-[12px] leading-snug text-foreground/85">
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
