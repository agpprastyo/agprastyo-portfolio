import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

const MermaidDiagram = ({ chart }) => {
    const containerRef = useRef(null);
    const [svgContent, setSvgContent] = useState("");
    const [naturalWidth, setNaturalWidth] = useState(560);
    const [renderError, setRenderError] = useState(false);

    useEffect(() => {
        let isMounted = true;

        mermaid.initialize({
            startOnLoad: false,
            securityLevel: "loose",
            theme: "dark",
            flowchart: {
                useMaxWidth: false,
                htmlLabels: true
            },
            themeVariables: {
                darkMode: true,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                fontSize: "12px",
                background: "transparent",
                mainBkg: "#151821",
                nodeBorder: "#2a3040",
                primaryColor: "#151821",
                primaryTextColor: "#d1d5db",
                primaryBorderColor: "#2a3040",
                lineColor: "#475569",
                secondaryColor: "#0f1219",
                tertiaryColor: "#151821",
                clusterBkg: "#0f1219",
                clusterBorder: "#222734",
                edgeLabelBackground: "#11141c",
            }
        });

        const uniqueId = `mermaid-${Math.random().toString(36).substring(2, 9)}`;

        const renderChart = async () => {
            try {
                const { svg } = await mermaid.render(uniqueId, chart);
                if (!isMounted) return;

                // Parse the rendered SVG so we can control sizing ourselves and
                // keep it readable inside narrow cards / mobile viewports.
                const parser = new DOMParser();
                const doc = parser.parseFromString(svg, "image/svg+xml");
                const svgEl = doc.documentElement;

                if (svgEl && svgEl.tagName.toLowerCase() === "svg") {
                    const viewBox = svgEl.getAttribute("viewBox");
                    if (viewBox) {
                        const parts = viewBox.split(/[ ,]+/).map(Number);
                        const widthFromViewBox = parts[2];
                        if (Number.isFinite(widthFromViewBox) && widthFromViewBox > 0) {
                            setNaturalWidth(Math.round(widthFromViewBox));
                        }
                    } else {
                        const widthAttr = parseFloat(svgEl.getAttribute("width"));
                        if (Number.isFinite(widthAttr) && widthAttr > 0) {
                            setNaturalWidth(Math.round(widthAttr));
                        }
                    }

                    svgEl.removeAttribute("width");
                    svgEl.removeAttribute("height");
                    svgEl.removeAttribute("style");
                    setSvgContent(new XMLSerializer().serializeToString(svgEl));
                } else {
                    const cleanedSvg = svg.replace(/background(-color)?:\s*#[fF]{3,6}/gi, "background: transparent");
                    setSvgContent(cleanedSvg);
                }
                setRenderError(false);
            } catch (err) {
                console.error("Mermaid render error:", err);
                if (isMounted) setRenderError(true);
            }
        };

        renderChart();

        return () => {
            isMounted = false;
        };
    }, [chart]);

    if (renderError) {
        return (
            <div className="p-2 text-xs text-zinc-400 font-mono">
                Failed to render diagram
            </div>
        );
    }

    return (
        <div
            ref={containerRef}
            className="mermaid-scroll w-full min-w-0 overflow-x-auto overscroll-x-contain custom-bento-scroll"
            style={{ "--mermaid-natural-width": `${naturalWidth}px` }}
            aria-label="System architecture diagram"
        >
            {!svgContent ? (
            <div className="flex h-32 items-center justify-center text-xs text-zinc-400 font-mono">
                Rendering diagram...
            </div>
            ) : (
                <div
                    className="mermaid-svg w-full min-w-0"
                    dangerouslySetInnerHTML={{ __html: svgContent }}
                />
            )}
        </div>
    );
};

export default MermaidDiagram;
