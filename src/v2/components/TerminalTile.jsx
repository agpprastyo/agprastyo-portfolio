import { useState, useRef, useEffect } from "react";
import { BentoCard } from "./BentoCard";
import { Copy, Check, CornerDownLeft } from "lucide-react";

export const TerminalTile = () => {
    const [history, setHistory] = useState([
        { type: "system", text: "agprastyo-kernel v2.4 initialized. Type 'help' for commands." }
    ]);
    const [input, setInput] = useState("");
    const [copied, setCopied] = useState(false);
    const bottomRef = useRef(null);

    const commands = {
        help: "ping, skills, projects, contact, resume, clear, whoami",
        whoami: "Agung Prasetyo — Backend Engineer (Go & Node.js microservices).",
        ping: "200 OK • latency: 11ms • Cloudflare Edge function healthy",
        skills: "Go, Fiber v3, sqlc, PostgreSQL, Redis, Docker, Kubernetes (GKE), ArgoCD, WebSockets",
        projects: "POS Kasir (Go Fiber, sqlc, Redis, WS) | KirimKarya (Bun, Hono, BullMQ, S3)",
        contact: "me@agprastyo.com | linkedin.com/in/agprastyo | github.com/agpprastyo",
        resume: "/resume.pdf"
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

            const output = commands[cmd] || `command not found: '${cmd}'. Type 'help'.`;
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
            title="Terminal" 
            badge="bash" 
            action={
                <button
                    onClick={copyCurl}
                    className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/[0.06] transition-colors"
                    title="Copy curl command"
                >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "Copied" : "curl ping"}</span>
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
                                    ? "text-emerald-400 font-semibold"
                                    : line.type === "system"
                                    ? "text-slate-500 italic text-[11px]"
                                    : "text-slate-300"
                            }`}
                        >
                            {line.text}
                        </div>
                    ))}
                    <div ref={bottomRef} />
                </div>

                {/* Input prompt */}
                <div className="pt-2 border-t border-white/[0.06] flex items-center gap-2 flex-shrink-0">
                    <span className="text-emerald-400 font-bold select-none text-xs">$</span>
                    <input 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        placeholder="type 'ping' or 'help'..."
                        className="flex-1 bg-transparent border-none outline-none text-white text-xs placeholder:text-slate-600 font-mono"
                        autoComplete="off"
                        spellCheck="false"
                    />
                    <CornerDownLeft className="w-3 h-3 text-slate-600 flex-shrink-0" />
                </div>
            </div>
        </BentoCard>
    );
};
