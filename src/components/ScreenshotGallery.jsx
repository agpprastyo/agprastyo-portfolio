import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

const ScreenshotGallery = ({ screenshots = [], note = null }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const trackRef = useRef(null);
    const dragRef = useRef({
        active: false,
        pointerId: null,
        startX: 0,
        startScroll: 0,
        moved: false,
        captured: false
    });
    const suppressClickRef = useRef(false);
    const lightboxSwipeRef = useRef(null);

    useEffect(() => {
        setActiveIndex((current) =>
            Math.min(current, Math.max(screenshots.length - 1, 0))
        );
    }, [screenshots.length]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track || typeof ResizeObserver === "undefined") return;

        let lastWidth = track.clientWidth;
        const observer = new ResizeObserver(() => {
            const nextWidth = track.clientWidth;
            if (nextWidth !== lastWidth && nextWidth > 0) {
                lastWidth = nextWidth;
                track.scrollTo({ left: activeIndex * nextWidth, behavior: "auto" });
            }
        });
        observer.observe(track);
        return () => observer.disconnect();
    }, [activeIndex]);

    useEffect(() => {
        if (lightboxIndex === null) return;

        const count = screenshots.length;
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.stopImmediatePropagation();
                setLightboxIndex(null);
            } else if (event.key === "ArrowLeft" && count > 1) {
                event.preventDefault();
                event.stopPropagation();
                setLightboxIndex((index) =>
                    index === null ? index : (index - 1 + count) % count
                );
            } else if (event.key === "ArrowRight" && count > 1) {
                event.preventDefault();
                event.stopPropagation();
                setLightboxIndex((index) =>
                    index === null ? index : (index + 1) % count
                );
            }
        };

        window.addEventListener("keydown", handleKeyDown, true);
        return () => window.removeEventListener("keydown", handleKeyDown, true);
    }, [lightboxIndex, screenshots.length]);

    if (screenshots.length === 0) return null;

    const clampIndex = (index) =>
        Math.max(0, Math.min(screenshots.length - 1, index));

    const goTo = (index, behavior = "smooth") => {
        const next = clampIndex(index);
        setActiveIndex(next);
        const track = trackRef.current;
        if (!track) return;
        if (typeof track.scrollTo === "function") {
            track.scrollTo({ left: next * track.clientWidth, behavior });
        } else {
            track.scrollLeft = next * track.clientWidth;
        }
    };

    const handleScroll = () => {
        const track = trackRef.current;
        if (!track || track.clientWidth === 0) return;
        const next = clampIndex(Math.round(track.scrollLeft / track.clientWidth));
        setActiveIndex((current) => (current === next ? current : next));
    };

    const handlePointerDown = (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        const track = trackRef.current;
        if (!track) return;
        dragRef.current = {
            active: true,
            pointerId: event.pointerId,
            startX: event.clientX,
            startScroll: track.scrollLeft,
            moved: false,
            captured: false
        };
        suppressClickRef.current = false;
    };

    const handlePointerMove = (event) => {
        const drag = dragRef.current;
        if (!drag.active || drag.pointerId !== event.pointerId) return;

        const dx = event.clientX - drag.startX;
        if (!drag.moved && Math.abs(dx) > 6) {
            drag.moved = true;
            try {
                event.currentTarget.setPointerCapture(event.pointerId);
                drag.captured = true;
            } catch {
                // Pointer capture can fail if the pointer is already gone.
            }
        }

        if (!drag.moved) return;
        event.preventDefault();
        const track = trackRef.current;
        if (track) track.scrollLeft = drag.startScroll - dx;
    };

    const finishPointerDrag = (event) => {
        const drag = dragRef.current;
        if (!drag.active || drag.pointerId !== event.pointerId) return;

        if (drag.captured) {
            try {
                event.currentTarget.releasePointerCapture(event.pointerId);
            } catch {
                // Ignore if capture was already released.
            }
        }

        drag.active = false;
        if (!drag.moved) return;

        suppressClickRef.current = true;
        window.setTimeout(() => {
            suppressClickRef.current = false;
        }, 0);

        const track = trackRef.current;
        if (track) {
            goTo(Math.round(track.scrollLeft / (track.clientWidth || 1)));
        }
    };

    const handleTrackClickCapture = (event) => {
        if (!suppressClickRef.current) return;
        event.preventDefault();
        event.stopPropagation();
    };

    const lightboxShot =
        lightboxIndex !== null && screenshots[lightboxIndex]
            ? screenshots[lightboxIndex]
            : null;

    const closeLightbox = () => setLightboxIndex(null);

    const stepLightbox = (direction) => {
        setLightboxIndex((index) =>
            index === null
                ? index
                : (index + direction + screenshots.length) % screenshots.length
        );
    };

    const handleLightboxPointerDown = (event) => {
        lightboxSwipeRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY
        };
        try {
            event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
            // Pointer capture is an enhancement; swipe still works without it.
        }
    };

    const handleLightboxPointerUp = (event) => {
        const start = lightboxSwipeRef.current;
        lightboxSwipeRef.current = null;
        if (!start || start.pointerId !== event.pointerId) return;

        try {
            event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
            // Ignore if capture was already released.
        }

        if (screenshots.length < 2) return;
        const dx = event.clientX - start.startX;
        const dy = event.clientY - start.startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            stepLightbox(dx < 0 ? 1 : -1);
        }
    };

    const goLightboxTo = (index) => {
        if (screenshots.length === 0) return;
        setLightboxIndex(((index % screenshots.length) + screenshots.length) % screenshots.length);
    };

    return (
        <div className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-border/60 bg-secondary/20">
                <div
                    ref={trackRef}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Screenshot carousel"
                    className="no-scrollbar flex w-full cursor-grab touch-pan-x select-none overflow-x-auto overscroll-x-contain active:cursor-grabbing"
                    style={{
                        scrollSnapType: "x mandatory",
                        WebkitOverflowScrolling: "touch"
                    }}
                    onScroll={handleScroll}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={finishPointerDrag}
                    onPointerCancel={finishPointerDrag}
                    onClickCapture={handleTrackClickCapture}
                    onDragStart={(event) => event.preventDefault()}
                >
                    {screenshots.map((shot, index) => (
                        <div
                            key={shot.src}
                            className="w-full flex-shrink-0 snap-center"
                            style={{ scrollSnapStop: "always" }}
                            aria-roledescription="slide"
                            aria-label={`${index + 1} of ${screenshots.length}: ${shot.alt}`}
                        >
                            <button
                                type="button"
                                onClick={() => setLightboxIndex(index)}
                                className="group relative block w-full overflow-hidden bg-secondary/20 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                                aria-label={`Open larger view: ${shot.alt}`}
                            >
                                <img
                                    src={shot.src}
                                    alt={shot.alt}
                                    width={1440}
                                    height={900}
                                    loading="lazy"
                                    decoding="async"
                                    draggable={false}
                                    className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                                />
                                <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md border border-white/20 bg-black/70 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-white opacity-90 shadow-sm backdrop-blur-sm">
                                    <ZoomIn className="h-3 w-3" />
                                    View
                                </span>
                            </button>
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-between gap-[var(--density-space-3)] border-t border-border/60 bg-background/70 px-[var(--density-space-3)] py-[var(--density-space-2-5)]">
                    <button
                        type="button"
                        onClick={() => goTo(activeIndex - 1)}
                        disabled={activeIndex === 0}
                        className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border/60 bg-background text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="Previous screenshot"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>

                    <div className="flex min-w-0 flex-col items-center gap-1.5">
                        <div
                            className="flex items-center gap-1.5"
                            role="group"
                            aria-label="Screenshot indicators"
                        >
                            {screenshots.map((shot, index) => (
                                <button
                                    key={shot.src}
                                    type="button"
                                    onClick={() => goTo(index)}
                                    aria-label={`Go to screenshot ${index + 1}: ${shot.alt}`}
                                    aria-current={activeIndex === index ? "true" : undefined}
                                    className={`h-1.5 rounded-full transition-all ${
                                        activeIndex === index
                                            ? "w-6 bg-foreground"
                                            : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                                    }`}
                                />
                            ))}
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground">
                            {activeIndex + 1} / {screenshots.length}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={() => goTo(activeIndex + 1)}
                        disabled={activeIndex === screenshots.length - 1}
                        className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border/60 bg-background text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="Next screenshot"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="mt-[var(--density-space-3)] space-y-[var(--density-space-1-5)] text-center">
                <p
                    className="min-h-[1.25rem] text-[length:var(--density-text-meta)] leading-relaxed text-foreground/80"
                    aria-live="polite"
                >
                    {screenshots[activeIndex]?.caption}
                </p>
                {note && (
                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {note}
                    </p>
                )}
            </div>

            {lightboxShot &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        data-screenshot-lightbox="true"
                        className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
                        onClick={closeLightbox}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Screenshot ${lightboxIndex + 1} of ${screenshots.length}: ${lightboxShot.alt}`}
                    >
                        <button
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                closeLightbox();
                            }}
                            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white transition-colors hover:bg-black"
                            aria-label="Close image preview"
                        >
                            <X className="h-4 w-4" />
                        </button>

                        {screenshots.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        goLightboxTo(lightboxIndex - 1);
                                    }}
                                    className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-colors hover:bg-black sm:left-6"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        goLightboxTo(lightboxIndex + 1);
                                    }}
                                    className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-colors hover:bg-black sm:right-6"
                                    aria-label="Next image"
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </button>
                            </>
                        )}

                        <figure
                            className="flex max-h-full w-full max-w-6xl touch-pan-y select-none flex-col items-center gap-3"
                            onClick={(event) => event.stopPropagation()}
                            onPointerDown={handleLightboxPointerDown}
                            onPointerUp={handleLightboxPointerUp}
                            onPointerCancel={() => {
                                lightboxSwipeRef.current = null;
                            }}
                        >
                            <div className="flex w-full items-center justify-center overflow-hidden rounded-lg border border-white/20 bg-black/40 shadow-2xl">
                                <img
                                    src={lightboxShot.src}
                                    alt={lightboxShot.alt}
                                    draggable={false}
                                    className="max-h-[68vh] w-auto max-w-full object-contain sm:max-h-[76vh]"
                                />
                            </div>
                            <figcaption className="flex w-full max-w-2xl flex-col items-center gap-1 px-2 text-center">
                                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                                    {lightboxIndex + 1} / {screenshots.length}
                                </span>
                                <span className="text-[11px] leading-relaxed text-zinc-200 sm:text-xs">
                                    {lightboxShot.caption}
                                </span>
                            </figcaption>
                        </figure>

                        <span className="sr-only" aria-live="polite">
                            Showing screenshot {lightboxIndex + 1} of {screenshots.length}
                        </span>
                    </div>,
                    document.body
                )}
        </div>
    );
};

export default ScreenshotGallery;
