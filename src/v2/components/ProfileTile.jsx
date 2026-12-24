import profilePhoto from "../../assets/profile.webp";
import { BentoCard } from "./BentoCard";
import { MapPin, Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export const ProfileTile = () => {
    return (
        <BentoCard 
            title="SYS_PROFILE // 01" 
            badge="AVAILABLE"
            headerColor="bg-[#a3e635]" // Wasabi lime green
            headerTextColor="text-black"
            badgeColor="bg-black text-[#a3e635]"
            borderColor="border-[#27272a]"
            cardBg="bg-[#141417]"
            accentBar="bg-[#a3e635]"
        >
            <div className="flex flex-col h-full justify-between gap-3 text-white">
                <div className="flex items-start gap-3.5">
                    {/* Brutalist Avatar Frame */}
                    <div className="relative flex-shrink-0">
                        <div className="w-16 h-16 border-2 border-black bg-[#a3e635] shadow-[3px_3px_0px_0px_#a3e635] overflow-hidden">
                            <img 
                                src={profilePhoto} 
                                alt="Agung Prasetyo" 
                                width={64}
                                height={64}
                                // eslint-disable-next-line react/no-unknown-property -- React 18 passes lowercase HTML attribute through without warning
                                fetchpriority="high"
                                className="w-full h-full object-cover filter contrast-110"
                            />
                        </div>
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="inline-block px-1.5 py-0.5 bg-[#a3e635]/20 text-[#a3e635] border border-[#a3e635]/40 text-[10px] font-mono font-bold tracking-widest uppercase mb-1">
                            BACKEND ENGINEER
                        </div>
                        <h1 className="text-xl font-black text-white tracking-tight uppercase leading-tight">
                            Agung Prasetyo
                        </h1>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 mt-1">
                            <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-[#a3e635]" /> Sleman, Yogyakarta
                            </span>
                        </div>
                    </div>
                </div>

                <div className="p-2.5 bg-black/60 border border-zinc-800 text-xs font-mono text-zinc-300 leading-relaxed space-y-1">
                    <p className="font-semibold text-white">
                        $ status: <span className="text-[#a3e635]">Open to High-Impact Roles</span>
                    </p>
                    <p className="text-[11px] text-zinc-400">
                        Specialized in high-throughput Go (Fiber v3) & Node.js microservices, verified SQL with sqlc, Redis cache-aside, and GitOps deployments on Kubernetes.
                    </p>
                </div>

                {/* Quick Brutalist Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800 font-mono text-xs">
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <a 
                            href="https://github.com/agpprastyo" 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-1.5 bg-zinc-900 hover:bg-[#a3e635] hover:text-black border border-zinc-700 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            title="GitHub"
                        >
                            <Github className="w-3.5 h-3.5" />
                        </a>
                        <a 
                            href="https://linkedin.com/in/agprastyo" 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-1.5 bg-zinc-900 hover:bg-[#38bdf8] hover:text-black border border-zinc-700 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            title="LinkedIn"
                        >
                            <Linkedin className="w-3.5 h-3.5" />
                        </a>
                        <a 
                            href="mailto:me@agprastyo.com" 
                            className="p-1.5 bg-zinc-900 hover:bg-[#fb923c] hover:text-black border border-zinc-700 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            title="Email"
                        >
                            <Mail className="w-3.5 h-3.5" />
                        </a>
                    </div>

                    <a 
                        href="https://assets.agprastyo.com/Agung_Prasetyo_Backend_Engineer_Resume.pdf" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#a3e635] text-black font-black text-xs border border-black shadow-[2px_2px_0px_0px_#ffffff] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all uppercase"
                    >
                        <span>RESUME.PDF</span>
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                    </a>
                </div>
            </div>
        </BentoCard>
    );
};
