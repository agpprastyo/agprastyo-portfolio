import { useState, useRef, useEffect } from "react";
import { BentoCard } from "./BentoCard";
import { Copy, Check, CornerDownLeft } from "lucide-react";

export const TerminalTile = () => {
    const [history, setHistory] = useState([
        { type: "system", text: "agprastyo-kernel v2.4 (x86_64-linux-gnu)" },
        { type: "system", text: "Type 'help' to inspect available backend commands." }
    ]);
    const [input, setInput] = useState("");
    const [copied, setCopied] = useState(false);
    const bottomRef = useRef(null);

    const commands = {
        help: "Commands: ping, skills, projects, contact, resume, clear, whoami",
        whoami: "Agung Prasetyo — Backend Engineer specializing in Go, Node.js, and Distributed Systems.",
        ping: "PONG! 200 OK • latency: 12ms • API status: healthy",
        skills: "Go, Fiber v3, Node.js, PostgreSQL (sqlc), Redis, Docker, Kubernetes (GKE), ArgoCD, WebSockets",
        projects: "1. POS Kasir (Go Fiber, sqlc, Redis, WS)\n2. KirimKarya (Bun, Hono, BullMQ, S3)",
        contact: "Email: me@agprastyo.com | LinkedIn: /in/agprastyo | GitHub: agpprastyo",
        resume: "Resume available at /resume.pdf"
    };

    const handleCommand = (e) => {
        if (e.key === "Enter") {
            const cmd = input.trim().toLowerCase();
            if (!cmd) return;

            if (cmd === "clear") {
                setHistory([]);
                setInput("");
                return;
            }

            const output = commands[cmd] || `command not found: ${cmd}. Type 'help' for available commands.`;
            setHistory(prev => [
                ...prev,
                { type: "user", text: `$ ${input}` },
                { type: "output", text: output }
            ]);
            setInput("");
        }
    };

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [history]);

    const copyCurl = () => {
        navigator.clipboard.writeText("curl -s https://agprastyo.com/api/ping");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <BentoCard 
            id="terminal" 
            title="Interactive Shell" 
            badge="bash" 
            accent="cyan"
            action={
                <button
                    onClick={copyCurl}
                    className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 hover:bg-white/10 text-cyan-300 border border-cyan-500/20 transition-colors"
                    title="Copy curl command"
                >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "Copied" : "Copy curl"}</span>
                </button>
            }
        >
            <div className="flex flex-col h-full font-mono text-xs text-slate-300">
                <div className="flex-1 overflow-y-auto space-y-1.5 custom-bento-scroll pr-1">
                    {history.map((line, idx) => (
                        <div 
                            key={idx} 
                            className={`whitespace-pre-wrap leading-relaxed ${
                                line.type === "user"
                                    ? "text-cyan-300 font-semibold"
                                    : line.type === "system"
                                    ? "text-muted-foreground/80 italic text-[11px]"
                                    : "text-slate-200"
                            }`}
                        >
                            {line.text}
                        </div>
                    ))}
                    <div ref={bottomRef} />
                </div>

                {/* Input prompt */}
                <div className="pt-2 border-t border-white/5 flex items-center gap-2 flex-shrink-0">
                    <span className="text-cyan-400 font-bold select-none">$</span>
                    <input 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        placeholder="type 'ping' or 'help'..."
                        className="flex-1 bg-transparent border-none outline-none text-white text-xs placeholder:text-muted-foreground/40 font-mono"
                        autoComplete="off"
                        spellCheck="false"
                    />
                    <CornerDownLeft className="w-3 h-3 text-muted-foreground/40 flex-shrink-0" />
                </div>
            </div>
        </BentoCard>
    );
};
