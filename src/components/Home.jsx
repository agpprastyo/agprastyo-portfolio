import { Suspense, lazy, useEffect, useRef, useState } from "react";
import profilePhoto from "../assets/profile.webp";
import { Github, Linkedin, Mail, MapPin, Briefcase, Terminal, Copy, Check, Sparkles } from "lucide-react";

const About = lazy(() => import("./About"));
const Projects = lazy(() => import("./Projects"));
const Contact = lazy(() => import("./Contact"));

const SectionFallback = () => (
    <div className="min-h-[200px] rounded-lg bg-secondary/20 animate-pulse" aria-hidden="true" />
);

const RevealSection = ({ id, children }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "-80px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id={id}
            ref={ref}
            className={`transition-all duration-500 ease-out ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
        >
            {children}
        </section>
    );
};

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
            <div
                data-home-cover="true"
                className="w-full h-[var(--density-home-cover)] md:h-[var(--density-home-cover-md)] relative overflow-hidden bg-gradient-to-r from-amber-500/10 via-primary/5 to-primary/10 border-b border-border/40 select-none"
            >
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
                    <span>v1.0</span>
                </div>
            </div>

            {/* Content Container */}
            <div className="max-w-4xl w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-12 pb-[var(--density-page-bottom)] relative mt-[var(--density-hero-pull)] md:mt-0">

                {/* Header Information (Text + Avatar overlapping cover) */}
                <div className="flex flex-col-reverse md:flex-row md:justify-between md:items-start mb-[var(--density-block-gap)] gap-[var(--density-item-gap)]">
                    <div className="min-w-0 flex-1 md:pt-[var(--density-space-8)]">
                        {/* Breadcrumbs */}
                        <div className="flex items-center gap-2 text-[length:var(--density-text-meta)] font-mono text-muted-foreground mb-[var(--density-gap)]">
                            <span>workspace</span>
                            <span>/</span>
                            <span>portfolio</span>
                            <span>/</span>
                            <span className="text-foreground">agung-prasetyo</span>
                        </div>

                        {/* Page Title */}
                        <h1 className="w-fit max-w-full break-words text-balance text-[length:var(--density-text-h1)] md:text-[length:var(--density-text-h1-md)] font-bold leading-[1.1] tracking-tight mb-[var(--density-gap)] text-foreground">
                            Agung Prasetyo
                        </h1>
                        <p className="text-muted-foreground text-[length:var(--density-text-lead)] md:text-[length:var(--density-text-lead-md)] mb-4 border-l-2 border-primary/50 pl-3 leading-relaxed">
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
                    <div className="w-[var(--density-avatar)] h-[var(--density-avatar)] md:w-[var(--density-avatar-md)] md:h-[var(--density-avatar-md)] md:mt-[var(--density-hero-pull-md)] flex-shrink-0 rounded-full overflow-hidden border-4 border-background bg-background shadow-xl ring-1 ring-border">
                        <img
                            src={profilePhoto}
                            alt="Agung Prasetyo"
                            width={128}
                            height={128}
                            // eslint-disable-next-line react/no-unknown-property -- React 18 passes lowercase HTML attribute through without warning
                            fetchpriority="high"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Notion-style Properties Block */}
                <div className="mb-[var(--density-block-gap)] border-t border-b border-border/50 py-3">
                    <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8 text-[length:var(--density-text-copy)]">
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
                </div>

                {/* Notion Callout Box: Current Focus */}
                <div className="mb-[var(--density-block-gap)] p-[var(--density-card-pad)] rounded-lg bg-secondary/40 border border-border/60 flex items-start gap-[var(--density-space-3-5)] shadow-sm">
                    <div className="p-1.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5">
                        <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="text-sm leading-relaxed">
                        <span className="font-semibold text-foreground">Current Focus: </span>
                        <span className="text-muted-foreground">
                            Designing resilient microservice architectures, high-concurrency database queries with sqlc & Redis, and automated GitOps CI/CD delivery on Kubernetes.
                        </span>
                    </div>
                </div>

                {/* Interactive Backend Ping Snippet */}
                <div className="mb-[var(--density-block-gap-lg)] rounded-lg border border-border/60 bg-secondary/30 overflow-hidden">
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
                    <div className="p-[var(--density-space-3)] text-xs font-mono text-muted-foreground flex items-center justify-between overflow-x-auto">
                        <span className="text-foreground/90 select-all">$ {curlCommand}</span>
                        <span className="text-[11px] text-muted-foreground/60 select-none pl-4">HTTP 200 OK • 12ms</span>
                    </div>
                </div>

                {/* Page Sections */}
                <div className="space-y-[var(--density-section-space)]">
                    <RevealSection id="about">
                        <Suspense fallback={<SectionFallback />}>
                            <About />
                        </Suspense>
                    </RevealSection>

                    <RevealSection id="projects">
                        <Suspense fallback={<SectionFallback />}>
                            <Projects />
                        </Suspense>
                    </RevealSection>

                    <RevealSection id="contact">
                        <Suspense fallback={<SectionFallback />}>
                            <Contact />
                        </Suspense>
                    </RevealSection>
                </div>
            </div>
        </div>
    );
};

export default Home;
