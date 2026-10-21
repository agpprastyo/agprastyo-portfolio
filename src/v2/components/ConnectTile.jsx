import { BentoCard } from "./BentoCard";
import { Linkedin, Mail, Send, Copy, Check } from "lucide-react";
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
            title="Gateway" 
            badge="Online" 
        >
            <div className="flex flex-col h-full justify-between gap-2.5 text-xs">
                <p className="text-slate-400 leading-relaxed text-xs">
                    Available for backend engineering roles, high-concurrency architecture, and contract projects.
                </p>

                <div className="space-y-2">
                    {/* LinkedIn Button */}
                    <a
                        href="https://linkedin.com/in/agprastyo"
                        target="_blank"
                        rel="noreferrer"
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#0077b5]/15 hover:bg-[#0077b5]/25 border border-[#0077b5]/30 text-white transition-colors"
                    >
                        <div className="flex items-center gap-2">
                            <Linkedin className="w-3.5 h-3.5 text-[#0077b5]" />
                            <span className="font-mono text-xs">Message on LinkedIn</span>
                        </div>
                        <Send className="w-3 h-3 text-slate-400" />
                    </a>

                    {/* Copy Email Button */}
                    <button
                        onClick={copyEmail}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-slate-300 hover:text-white transition-colors"
                    >
                        <div className="flex items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="font-mono text-xs">me@agprastyo.com</span>
                        </div>
                        {copied ? (
                            <span className="text-[10px] text-emerald-400 font-mono inline-flex items-center gap-1">
                                <Check className="w-3 h-3" /> Copied
                            </span>
                        ) : (
                            <Copy className="w-3 h-3 text-slate-500" />
                        )}
                    </button>
                </div>
            </div>
        </BentoCard>
    );
};
