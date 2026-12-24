import { useEffect, useState } from "react";
import { Rows3, Rows4 } from "lucide-react";
import {
    COMPACT_DENSITY,
    DEFAULT_DENSITY,
    applyDensity,
    readDensity,
    writeDensity,
} from "../lib/density";

const DensityToggle = () => {
    const [density, setDensity] = useState(() => readDensity());
    const isCompact = density === COMPACT_DENSITY;
    const currentLabel = isCompact ? "Compact" : "Comfortable";
    const nextLabel = isCompact ? "Comfortable" : "Compact";

    useEffect(() => {
        applyDensity(density);
        writeDensity(density);
    }, [density]);

    return (
        <button
            type="button"
            onClick={() => setDensity(isCompact ? DEFAULT_DENSITY : COMPACT_DENSITY)}
            aria-pressed={isCompact}
            aria-label={`Display density: ${currentLabel}. Switch to ${nextLabel}.`}
            title={`Display density: ${currentLabel} (click for ${nextLabel})`}
            className="hidden h-8 items-center justify-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-white/5 md:flex"
        >
            {isCompact ? (
                <Rows4 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
                <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="whitespace-nowrap">{currentLabel}</span>
        </button>
    );
};

export default DensityToggle;
