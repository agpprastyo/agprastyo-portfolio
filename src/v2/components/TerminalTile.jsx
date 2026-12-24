import { useState, useRef, useEffect } from "react";
import { BentoCard } from "./BentoCard";
import { Copy, Check, CornerDownLeft } from "lucide-react";

export const TerminalTile = () => {
    const [history, setHistory] = useState([
        { type: "system", text: "agprastyo-kernel v2.4 (x86_64). Ready. Type 'help'." },
        { type: "output", text: "tip: run 'curl ping' or type 'skills' / 'projects'" }
    ]);
    const [input, setInput] = useState("");
    const [copied, setCopied] = useState(false);
    const scrollRef = useRef(null);

    const commands = {
        help: "AVAILABLE COMMANDS: ping, skills, projects, contact, resume, whoami, clear",
        whoami: "Agung Prasetyo — Backend Engineer. Core: Go, Fiber v3, PostgreSQL, Redis, Kubernetes.",
        ping: "200 OK • Latency: 9ms • Edge Status: ACTIVE • Handshake: Verified",
        skills: "Go (Golang), Fiber v3, sqlc, PostgreSQL, MongoDB, Redis, Docker, Kubernetes (GKE), ArgoCD, WebSockets",
        projects: "1. POS Kasir (Cloudflare Workers, Hono, D1, Durable Objects, React 19)\n2. Kinetiq (Go Fiber, TimescaleDB, Redis Streams, SvelteKit 5)",
        contact: "me@agprastyo.com // linkedin.com/in/agprastyo // github.com/agpprastyo",
        resume: "Resume document served at https://assets.agprastyo.com/Agung_Prasetyo_Backend_Engineer_Resume.pdf"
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

            const output = commands[cmd] || `unknown command: '${cmd}'. Try 'help'.`;
            setHistory(prev => [
                ...prev,
                { type: "user", text: `$ ${input}` },
                { type: "output", text: output }
            ]);
            setInput("");
        }
    };

    useEffect(() => {
        // Scroll only the terminal's own history container so the mobile page doesn't jump.
        const el = scrollRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [history]);

    const copyCurl = () => {
        navigator.clipboard.writeText("curl -s https://agprastyo.com/api/ping");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <BentoCard 
            title="SHELL_EXEC // 04" 
            badge="BASH"
            headerColor="bg-[#e879f9]" // Orchid Violet
            headerTextColor="text-black"
            badgeColor="bg-black text-[#e879f9]"
            borderColor="border-[#27272a]"
            cardBg="bg-[#101014]"
            action={
                <button
                    onClick={copyCurl}
                    className="flex items-center gap-1 px-2 py-0.5 bg-black text-[#e879f9] border border-black font-mono text-[10px] font-bold uppercase transition-transform active:scale-95"
                    title="Copy curl command"
                >
                    {copied ? <Check className="w-3 h-3 text-[#a3e635]" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "COPIED" : "CURL PING"}</span>
                </button>
            }
        >
            <div className="flex flex-col h-full font-mono text-xs text-zinc-300">
                <div ref={scrollRef} className="flex-1 max-h-48 lg:max-h-none overflow-y-auto space-y-1.5 custom-bento-scroll pr-1">
                    {history.map((line, idx) => (
                        <div 
                            key={idx} 
                            className={`whitespace-pre-wrap leading-relaxed ${
                                line.type === "user"
                                    ? "text-[#a3e635] font-bold"
                                    : line.type === "system"
                                    ? "text-zinc-500 text-[11px]"
                                    : "text-zinc-200"
                            }`}
                        >
                            {line.text}
                        </div>
                    ))}
                </div>

                {/* Input prompt */}
                <div className="pt-2 border-t border-zinc-800 flex items-center gap-2 flex-shrink-0">
                    <span className="text-[#e879f9] font-black select-none text-xs">&gt;</span>
                    <input 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        placeholder="type 'ping' or 'help'..."
                        className="flex-1 bg-transparent border-none outline-none text-[#a3e635] text-xs placeholder:text-zinc-600 font-mono font-bold"
                        autoComplete="off"
                        spellCheck="false"
                    />
                    <CornerDownLeft className="w-3 h-3 text-zinc-600 flex-shrink-0" />
                </div>
            </div>
        </BentoCard>
    );
};
