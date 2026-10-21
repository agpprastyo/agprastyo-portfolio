import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

const MermaidDiagram = ({ chart }) => {
    const containerRef = useRef(null);
    const [svgContent, setSvgContent] = useState("");
    const [renderError, setRenderError] = useState(false);

    useEffect(() => {
        let isMounted = true;

        mermaid.initialize({
            startOnLoad: false,
            securityLevel: "loose",
            theme: "dark",
            themeVariables: {
                darkMode: true,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                fontSize: "11px",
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
                if (isMounted) {
                    // Strip inline white background if mermaid injects one
                    const cleanedSvg = svg.replace(/background(-color)?:\s*#[fF]{3,6}/gi, "background: transparent");
                    setSvgContent(cleanedSvg);
                    setRenderError(false);
                }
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
            <div className="p-2 text-xs text-muted-foreground font-mono">
                Failed to render diagram
            </div>
        );
    }

    return (
        <div 
            ref={containerRef}
            className="w-full h-full flex items-center justify-center [&_svg]:max-h-full [&_svg]:w-auto [&_svg]:max-w-full select-none"
            dangerouslySetInnerHTML={{ __html: svgContent }}
        />
    );
};

export default MermaidDiagram;
