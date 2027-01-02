import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const NAV_LINKS = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
];

const SOCIAL_LINKS = [
    {
        href: "https://github.com/agpprastyo",
        label: "GitHub",
        icon: Github,
        external: true,
    },
    {
        href: "https://linkedin.com/in/agprastyo",
        label: "LinkedIn",
        icon: Linkedin,
        external: true,
    },
    {
        href: "mailto:me@agprastyo.com",
        label: "Email",
        icon: Mail,
        external: false,
    },
];

const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer
            data-site-footer="true"
            className="w-full border-t border-border/60 bg-background/80"
        >
            <div className="mx-auto w-full max-w-4xl px-5 py-[var(--density-space-8)] sm:px-8 md:px-10 lg:px-12">
                <div className="flex flex-col gap-[var(--density-space-6)] sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 max-w-sm">
                        <p className="font-mono text-[length:var(--density-text-meta)] uppercase tracking-wider text-foreground/75">
                            workspace / portfolio
                        </p>
                        <p className="mt-2 text-sm font-semibold text-foreground">
                            Agung Prasetyo
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-foreground/75">
                            Backend Engineer specializing in Go &amp; Node.js microservices.
                        </p>
                    </div>

                    <div className="flex min-w-0 flex-col gap-[var(--density-space-4)] sm:items-end">
                        <nav
                            aria-label="Footer navigation"
                            className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm"
                        >
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className={`inline-flex min-h-8 items-center text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline ${focusRing}`}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>

                        <div className="flex items-center gap-2">
                            {SOCIAL_LINKS.map(({ href, label, icon: Icon, external }) => (
                                <a
                                    key={label}
                                    href={href}
                                    {...(external
                                        ? { target: "_blank", rel: "noreferrer" }
                                        : {})}
                                    aria-label={label}
                                    title={label}
                                    className={`inline-flex h-9 w-9 items-center justify-center rounded-md border border-border/60 text-foreground/75 transition-colors hover:border-border hover:bg-secondary hover:text-foreground ${focusRing}`}
                                >
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-[var(--density-space-6)] flex flex-col gap-[var(--density-space-2)] border-t border-border/50 pt-[var(--density-space-4)] text-[length:var(--density-text-meta)] font-mono text-foreground/75 sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; {year} Agung Prasetyo</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span>Built with React, Vite &amp; Tailwind CSS</span>
                        <a
                            href="#top"
                            className={`inline-flex min-h-8 items-center gap-1.5 underline-offset-4 transition-colors hover:text-foreground hover:underline ${focusRing}`}
                        >
                            Back to top
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
