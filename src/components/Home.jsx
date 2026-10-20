import { useState } from "react";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import profilePhoto from "../assets/profile.webp";
import { Github, Linkedin, Mail, MapPin, Briefcase, Terminal, Copy, Check, Sparkles, Activity, Layers, Database } from "lucide-react";
import { motion } from "framer-motion";

const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const stats = [
    { label: "Platform Users Served", value: "10M+", icon: Activity, detail: "across high-traffic production" },
    { label: "Microservices", value: "18+", icon: Layers, detail: "Go & Node.js architecture" },
    { label: "Active Listings Handled", value: "100K+", icon: Database, detail: "query optimized with Redis & sqlc" }
];

const Home = () => {
    const [copied, setCopied] = useState(false);
    const curlCommand = "curl -s https://agprastyo.com/api/ping";

    const handleCopy = () => {
        navigator.clipboard.writeText(curlCommand);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex flex-col w-full">
            {/* Notion Cover Header */}
            <div className="w-full h-36 md:h-48 relative overflow-hidden bg-gradient-to-r from-amber-500/10 via-primary/5 to-primary/10 border-b border-border/40 select-none">
                {/* Decorative architectural grid/lines */}
                <div 
                    className="absolute inset-0 opacity-40 dark:opacity-25"
                    style={{
                        backgroundImage: `linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                                          linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)`,
                        backgroundSize: "32px 32px"
                    }}
                />
                
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />

                {/* Cover status indicator */}
                <div className="absolute top-4 left-6 md:left-12 flex items-center gap-2 text-xs font-mono text-muted-foreground/80 bg-background/70 backdrop-blur-sm px-2.5 py-1 rounded border border-border/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>SYS_ONLINE</span>
                    <span className="text-border">|</span>
                    <span>v2.4-notion</span>
                </div>
            </div>

            {/* Content Container */}
            <div className="max-w-3xl w-full mx-auto px-6 md:px-12 pb-24 relative -mt-14 md:-mt-16">

                {/* Header Information (Text + Avatar overlapping cover) */}
                <motion.div
                    className="flex flex-col-reverse md:flex-row md:justify-between md:items-end mb-8 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <div className="flex-1">
                        {/* Breadcrumbs */}
                        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-3">
                            <span>workspace</span>
                            <span>/</span>
                            <span>portfolio</span>
                            <span>/</span>
                            <span className="text-foreground">agung-prasetyo</span>
                        </div>

                        {/* Page Title */}
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-foreground">
                            Agung Prasetyo
                        </h1>
                        <p className="text-muted-foreground text-lg md:text-xl mb-5 border-l-2 border-primary/50 pl-3 leading-relaxed">
                            Backend Engineer specializing in <span className="text-foreground font-medium">Go</span> & <span className="text-foreground font-medium">Node.js</span> microservices
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            <a 
                                href="https://github.com/agpprastyo" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-secondary rounded-md border border-border/50 hover:border-border"
                                title="GitHub"
                            >
                                <Github className="w-4 h-4" />
                            </a>
                            <a 
                                href="https://linkedin.com/in/agprastyo" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-secondary rounded-md border border-border/50 hover:border-border"
                                title="LinkedIn"
                            >
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a 
                                href="mailto:me@agprastyo.com" 
                                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-secondary rounded-md border border-border/50 hover:border-border"
                                title="Email"
                            >
                                <Mail className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Page Icon (Avatar) with Notion-style ring */}
                    <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-full overflow-hidden border-4 border-background bg-background shadow-xl ring-1 ring-border">
                        <img
                            src={profilePhoto}
                            alt="Agung Prasetyo"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>

                {/* Notion-style Properties Block */}
                <motion.div
                    className="mb-8 border-t border-b border-border/50 py-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                >
                    <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8 text-[13px]">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="w-3.5 h-3.5 text-muted-foreground/70" />
                            <span className="text-muted-foreground/80">Location:</span>
                            <span className="text-foreground font-medium">Sleman, Yogyakarta</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Briefcase className="w-3.5 h-3.5 text-muted-foreground/70" />
                            <span className="text-muted-foreground/80">Status:</span>
                            <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Open to Work
                            </span>
                        </div>
                    </div>
                </motion.div>

                {/* Notion Callout Box: Current Focus */}
                <motion.div
                    className="mb-8 p-4 rounded-lg bg-secondary/40 border border-border/60 flex items-start gap-3.5 shadow-sm"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="p-1.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5">
                        <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="text-sm leading-relaxed">
                        <span className="font-semibold text-foreground">Current Focus: </span>
                        <span className="text-muted-foreground">
                            Designing resilient microservice architectures, high-concurrency database queries with sqlc & Redis, and automated GitOps CI/CD delivery on Kubernetes.
                        </span>
                    </div>
                </motion.div>

                {/* Engineering Metrics Highlight Bar (Notion Bento Grid) */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                >
                    {stats.map((stat, i) => {
                        const Icon = stat.icon;
                        return (
                            <div 
                                key={i} 
                                className="group p-4 rounded-lg border border-border/60 bg-background/60 hover:bg-secondary/40 hover:border-border transition-all duration-200"
                            >
                                <div className="flex items-center justify-between text-muted-foreground mb-1.5">
                                    <span className="text-xs font-mono tracking-tight uppercase">{stat.label}</span>
                                    <Icon className="w-3.5 h-3.5 text-muted-foreground/70 group-hover:text-foreground transition-colors" />
                                </div>
                                <div className="text-2xl font-bold tracking-tight text-foreground mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-[11px] text-muted-foreground leading-tight">
                                    {stat.detail}
                                </div>
                            </div>
                        );
                    })}
                </motion.div>

                {/* Interactive Backend Ping Snippet */}
                <motion.div
                    className="mb-14 rounded-lg border border-border/60 bg-secondary/30 overflow-hidden"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <div className="flex items-center justify-between px-3.5 py-2 border-b border-border/40 bg-secondary/50 text-xs text-muted-foreground font-mono">
                        <div className="flex items-center gap-2">
                            <Terminal className="w-3.5 h-3.5 text-primary/70" />
                            <span>Quick Terminal Ping</span>
                        </div>
                        <button
                            onClick={handleCopy}
                            className="flex items-center gap-1.5 px-2 py-0.5 rounded hover:bg-background/80 hover:text-foreground transition-colors text-[11px]"
                            title="Copy command"
                        >
                            {copied ? (
                                <>
                                    <Check className="w-3 h-3 text-emerald-500" />
                                    <span className="text-emerald-500 font-sans">Copied!</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="w-3 h-3" />
                                    <span className="font-sans">Copy</span>
                                </>
                            )}
                        </button>
                    </div>
                    <div className="p-3 text-xs font-mono text-muted-foreground flex items-center justify-between overflow-x-auto">
                        <span className="text-foreground/90 select-all">$ {curlCommand}</span>
                        <span className="text-[11px] text-muted-foreground/60 select-none pl-4">HTTP 200 OK • 12ms</span>
                    </div>
                </motion.div>

                {/* Page Sections */}
                <div className="space-y-16">
                    <motion.section id="about" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
                        <div className="font-mono text-[11px] text-muted-foreground/50 mb-3 tracking-widest uppercase select-none">{"// 01 About"}</div>
                        <About />
                    </motion.section>

                    <motion.section id="projects" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
                        <div className="font-mono text-[11px] text-muted-foreground/50 mb-3 tracking-widest uppercase select-none">{"// 02 Projects"}</div>
                        <Projects />
                    </motion.section>

                    <motion.section id="contact" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
                        <div className="font-mono text-[11px] text-muted-foreground/50 mb-3 tracking-widest uppercase select-none">{"// 03 Contact"}</div>
                        <Contact />
                    </motion.section>
                </div>
            </div>
        </div>
    );
};

export default Home;
