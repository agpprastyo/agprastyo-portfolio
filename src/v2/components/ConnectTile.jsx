import { BentoCard } from "./BentoCard";
import { Linkedin, Mail, Send, Copy } from "lucide-react";
import { useState } from "react";

export const ConnectTile = () => {
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText("me@agprastyo.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <BentoCard 
            id="connect" 
            title="Direct Gateway" 
            badge="Online" 
            accent="slate"
        >
            <div className="flex flex-col h-full justify-between gap-3 text-xs">
                <div>
                    <p className="text-slate-300 leading-relaxed text-xs">
                        Open for full-time backend roles, distributed system architecture, and technical consulting.
                    </p>
                </div>

                <div className="space-y-2">
                    {/* LinkedIn Button */}
                    <a
                        href="https://linkedin.com/in/agprastyo"
                        target="_blank"
                        rel="noreferrer"
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#0077b5]/15 hover:bg-[#0077b5]/25 border border-[#0077b5]/30 text-white transition-colors group"
                    >
                        <div className="flex items-center gap-2">
                            <Linkedin className="w-4 h-4 text-[#0077b5] group-hover:scale-110 transition-transform" />
                            <span className="font-mono text-xs">LinkedIn Message</span>
                        </div>
                        <Send className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
                    </a>

                    {/* Copy Email Button */}
                    <button
                        onClick={copyEmail}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                    >
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-emerald-400" />
                            <span className="font-mono text-xs">me@agprastyo.com</span>
                        </div>
                        {copied ? (
                            <span className="text-[10px] text-emerald-400 font-mono">Copied!</span>
                        ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                        )}
                    </button>
                </div>
            </div>
        </BentoCard>
    );
};
