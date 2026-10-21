import profilePhoto from "../../assets/profile.webp";
import { BentoCard } from "./BentoCard";
import { MapPin, Briefcase, FileDown, Github, Linkedin, Mail } from "lucide-react";

export const ProfileTile = () => {
    return (
        <BentoCard 
            title="Overview" 
            badge="Open to Work"
        >
            <div className="flex flex-col h-full justify-between gap-2.5">
                <div className="flex items-center gap-3.5">
                    {/* Compact Avatar */}
                    <div className="relative flex-shrink-0">
                        <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/10 ring-1 ring-white/5">
                            <img 
                                src={profilePhoto} 
                                alt="Agung Prasetyo" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-[#0f1219]"></span>
                        </span>
                    </div>

                    <div className="min-w-0 flex-1">
                        <h1 className="text-base font-bold text-white tracking-tight leading-snug">
                            Agung Prasetyo
                        </h1>
                        <p className="text-xs text-slate-400 font-mono">
                            Backend Engineer (Go & Node.js)
                        </p>
                        <div className="flex items-center gap-2.5 text-[11px] text-slate-500 mt-1">
                            <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-slate-400" /> Sleman, ID
                            </span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1 text-emerald-400/90 font-medium">
                                <Briefcase className="w-3 h-3" /> Available
                            </span>
                        </div>
                    </div>
                </div>

                <p className="text-xs text-slate-300/80 leading-relaxed line-clamp-3">
                    Shipped across 18+ services on a platform serving 10M+ users. Focused on high-performance REST APIs (Go Fiber, sqlc), Redis cache-aside, and GitOps CI/CD delivery on Kubernetes.
                </p>

                {/* Bottom Row Links */}
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
                    <div className="flex items-center gap-1">
                        <a 
                            href="https://github.com/agpprastyo" 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-1.5 rounded-md hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                            title="GitHub"
                        >
                            <Github className="w-3.5 h-3.5" />
                        </a>
                        <a 
                            href="https://linkedin.com/in/agprastyo" 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-1.5 rounded-md hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                            title="LinkedIn"
                        >
                            <Linkedin className="w-3.5 h-3.5" />
                        </a>
                        <a 
                            href="mailto:me@agprastyo.com" 
                            className="p-1.5 rounded-md hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                            title="Email"
                        >
                            <Mail className="w-3.5 h-3.5" />
                        </a>
                    </div>

                    <a 
                        href="/resume.pdf" 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 border border-white/[0.08] text-[11px] font-mono transition-colors"
                    >
                        <FileDown className="w-3 h-3 text-emerald-400" />
                        <span>Resume.pdf</span>
                    </a>
                </div>
            </div>
        </BentoCard>
    );
};
