import { BentoCard } from "./BentoCard";
import { Linkedin, Mail, Copy, Check, ArrowUpRight } from "lucide-react";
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
            title="DIRECT_LINK // 06" 
            badge="READY"
            headerColor="bg-[#facc15]" // Vibrant Cyber Yellow
            headerTextColor="text-black"
            badgeColor="bg-black text-[#facc15]"
            borderColor="border-[#27272a]"
            cardBg="bg-[#141417]"
        >
            <div className="flex flex-col h-full justify-between gap-2.5 font-mono text-xs">
                <div>
                    <div className="text-[11px] font-bold text-white mb-1 uppercase">
                        INITIATE COLLABORATION
                    </div>
                    <p className="text-zinc-400 text-xs font-sans leading-relaxed">
                        Open for engineering roles, microservice consulting, and high-concurrency systems design.
                    </p>
                </div>

                <div className="space-y-2">
                    {/* LinkedIn Button */}
                    <a
                        href="https://linkedin.com/in/agprastyo"
                        target="_blank"
                        rel="noreferrer"
                        className="w-full flex items-center justify-between px-3 py-2 bg-[#0077b5] text-white border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0px_0px_#ffffff] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                    >
                        <div className="flex min-w-0 items-center gap-2">
                            <Linkedin className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate">LINKEDIN MESSAGE</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 stroke-[3] flex-shrink-0" />
                    </a>

                    {/* Copy Email Button */}
                    <button
                        onClick={copyEmail}
                        className="w-full flex items-center justify-between px-3 py-2 bg-black hover:bg-zinc-900 border border-zinc-700 text-zinc-200 font-bold uppercase text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-colors"
                    >
                        <div className="flex min-w-0 items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-[#facc15] flex-shrink-0" />
                            <span className="text-[11px] font-mono truncate">me@agprastyo.com</span>
                        </div>
                        {copied ? (
                            <span className="text-[10px] text-[#a3e635] inline-flex items-center gap-1 flex-shrink-0">
                                <Check className="w-3 h-3" /> COPIED!
                            </span>
                        ) : (
                            <Copy className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                        )}
                    </button>
                </div>
            </div>
        </BentoCard>
    );
};
