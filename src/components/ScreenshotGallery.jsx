import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ZoomIn } from "lucide-react";

const ScreenshotGallery = ({ screenshots = [], note = null, theme = "light", layout = "grid" }) => {
    const [activeIndex, setActiveIndex] = useState(null);
    const dark = theme === "dark";
    const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

    useEffect(() => {
        if (!activeShot) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.stopImmediatePropagation();
                setActiveIndex(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeShot]);

    if (screenshots.length === 0) return null;

    return (
        <div className="min-w-0">
            {note && (
                <p
                    className={`mb-3 rounded-md border px-3 py-2 text-[11px] leading-relaxed ${
                        dark
                            ? "border-zinc-800 bg-black/40 font-mono text-zinc-400"
                            : "border-border/60 bg-secondary/30 text-muted-foreground"
                    }`}
                >
                    {note}
                </p>
            )}

            <div className={layout === "single" ? "grid gap-2.5" : "grid gap-3 sm:grid-cols-3"}>
                {screenshots.map((shot, index) => (
                    <figure
                        key={shot.src}
                        className={`min-w-0 overflow-hidden border ${
                            dark
                                ? "border-zinc-800 bg-black/50"
                                : "border-border/60 bg-secondary/20"
                        }`}
                    >
                        <button
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            className="group relative block w-full overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            aria-label={`Open larger view: ${shot.alt}`}
                        >
                            <img
                                src={shot.src}
                                alt={shot.alt}
                                width={1440}
                                height={900}
                                loading="lazy"
                                decoding="async"
                                className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                            <span
                                className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 border border-black/30 bg-black/70 px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase text-white opacity-90 backdrop-blur-sm"
                            >
                                <ZoomIn className="h-3 w-3" />
                                View
                            </span>
                        </button>
                        <figcaption
                            className={`border-t px-2.5 py-2 text-[10.5px] leading-snug ${
                                dark
                                    ? "border-zinc-800 font-mono text-zinc-400"
                                    : "border-border/50 text-muted-foreground"
                            }`}
                        >
                            {shot.caption}
                        </figcaption>
                    </figure>
                ))}
            </div>

            {activeShot &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        data-screenshot-lightbox="true"
                        className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
                        onClick={() => setActiveIndex(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeShot.alt}
                    >
                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                setActiveIndex(null);
                            }}
                            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white transition-colors hover:bg-black"
                            aria-label="Close image preview"
                        >
                            <X className="h-4 w-4" />
                        </button>
                        <figure
                            className="flex max-h-full max-w-full flex-col items-center gap-3"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <img
                                src={activeShot.src}
                                alt={activeShot.alt}
                                className="max-h-[78vh] max-w-full border border-white/20 object-contain shadow-2xl"
                            />
                            <figcaption className="max-w-2xl px-2 text-center text-[11px] leading-relaxed text-zinc-200 sm:text-xs">
                                {activeShot.caption}
                            </figcaption>
                        </figure>
                    </div>,
                    document.body
                )}
        </div>
    );
};

export default ScreenshotGallery;
