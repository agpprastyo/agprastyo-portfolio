import profilePhoto from "../../assets/profile.webp";
import { BentoCard } from "./BentoCard";
import { MapPin, Briefcase, FileDown, Github, Linkedin, Mail } from "lucide-react";

export const ProfileTile = () => {
    return (
        <BentoCard 
            id="profile" 
            title="Engineer Overview" 
            badge="Available" 
            accent="emerald"
        >
            <div className="flex flex-col h-full justify-between gap-3">
                <div className="flex items-start gap-4">
                    {/* Avatar with Radar Ripple */}
                    <div className="relative flex-shrink-0">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-lg ring-4 ring-emerald-500/10">
                            <img 
                                src={profilePhoto} 
                                alt="Agung Prasetyo" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-[#0e131f]"></span>
                        </span>
                    </div>

                    <div className="flex-1 min-w-0">
                        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight truncate">
                            Agung Prasetyo
                        </h1>
                        <p className="text-xs sm:text-sm text-emerald-400/90 font-mono mt-0.5 font-medium">
                            Backend Engineer
                        </p>
                        <div className="flex items-center gap-3 text-[11px] text-muted-foreground mt-2">
                            <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-muted-foreground/70" /> Sleman, ID
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <Briefcase className="w-3 h-3 text-emerald-400" /> Go & Node.js
                            </span>
                        </div>
                    </div>
                </div>

                <p className="text-xs text-slate-300/80 leading-relaxed">
                    Building resilient microservices across 18+ services serving 10M+ users. Focused on high-concurrency DB optimization (sqlc, Redis), GitOps CI/CD, and Kubernetes orchestration.
                </p>

                {/* Quick Action Buttons */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5 gap-2">
                    <div className="flex items-center gap-1.5">
                        <a 
                            href="https://github.com/agpprastyo" 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-white/5"
                            title="GitHub"
                        >
                            <Github className="w-3.5 h-3.5" />
                        </a>
                        <a 
                            href="https://linkedin.com/in/agprastyo" 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-white/5"
                            title="LinkedIn"
                        >
                            <Linkedin className="w-3.5 h-3.5" />
                        </a>
                        <a 
                            href="mailto:me@agprastyo.com" 
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-white/5"
                            title="Email"
                        >
                            <Mail className="w-3.5 h-3.5" />
                        </a>
                    </div>

                    <a 
                        href="/resume.pdf" 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono transition-colors"
                    >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>Resume.pdf</span>
                    </a>
                </div>
            </div>
        </BentoCard>
    );
};
