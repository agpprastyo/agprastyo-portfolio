import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

const MermaidDiagram = ({ chart }) => {
    const containerRef = useRef(null);
    const [svgContent, setSvgContent] = useState("");
    const [renderError, setRenderError] = useState(false);

    useEffect(() => {
        let isMounted = true;
        const isDark = document.documentElement.classList.contains("dark");

        // Custom Notion-like theme configuration for Mermaid
        mermaid.initialize({
            startOnLoad: false,
            securityLevel: "loose",
            theme: "base",
            themeVariables: {
                darkMode: isDark,
                fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', Menlo, monospace",
                fontSize: "12px",
                primaryColor: isDark ? "#262626" : "#f4f4f2",
                primaryTextColor: isDark ? "#dedede" : "#2f2f2f",
                primaryBorderColor: isDark ? "#404040" : "#d4d4d0",
                lineColor: isDark ? "#737373" : "#8c8c88",
                secondaryColor: isDark ? "#1c1c1c" : "#fafaf9",
                tertiaryColor: isDark ? "#2e2e2e" : "#f0f0ee",
                clusterBkg: isDark ? "#171717" : "#fbfbfa",
                clusterBorder: isDark ? "#383838" : "#e5e5e3",
                edgeLabelBackground: isDark ? "#1f1f1f" : "#ffffff",
                nodeBorder: isDark ? "#525252" : "#cccccc",
                mainBkg: isDark ? "#222222" : "#f7f7f5",
            }
        });

        const uniqueId = `mermaid-${Math.random().toString(36).substring(2, 9)}`;

        const renderChart = async () => {
            try {
                const { svg } = await mermaid.render(uniqueId, chart);
                if (isMounted) {
                    setSvgContent(svg);
                    setRenderError(false);
                }
            } catch (err) {
                console.error("Mermaid rendering error:", err);
                if (isMounted) {
                    setRenderError(true);
                }
            }
        };

        renderChart();

        return () => {
            isMounted = false;
        };
    }, [chart]);

    if (renderError) {
        return (
            <div className="p-3 text-xs text-muted-foreground font-mono bg-destructive/10 rounded-md">
                Failed to render diagram
            </div>
        );
    }

    return (
        <div 
            ref={containerRef}
            className="w-full overflow-x-auto py-2 flex justify-center [&_svg]:max-w-full [&_svg]:h-auto select-none"
            dangerouslySetInnerHTML={{ __html: svgContent }}
        />
    );
};

export default MermaidDiagram;
