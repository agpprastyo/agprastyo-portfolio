import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
    Mail,
    MapPin,
    Send,
    Copy,
    Check,
    Linkedin,
    MessageSquare,
    Loader2,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

const INITIAL_FORM = {
    name: "",
    email: "",
    message: "",
    website: "",
};

const TURNSTILE_SITE_KEY =
    import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAAGowKuZ0Rlc8hA3A";
const TURNSTILE_SCRIPT_SRC =
    "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const Contact = () => {
    const [copied, setCopied] = useState(false);
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [status, setStatus] = useState("idle");
    const [feedback, setFeedback] = useState("");
    const [turnstileToken, setTurnstileToken] = useState("");
    const [shouldLoadTurnstile, setShouldLoadTurnstile] = useState(false);
    const containerRef = useRef(null);
    const turnstileRef = useRef(null);
    const widgetIdRef = useRef(null);

    const triggerTurnstileLoad = () => {
        setShouldLoadTurnstile(true);
    };

    const resetTurnstile = () => {
        setTurnstileToken("");
        if (widgetIdRef.current !== null && window.turnstile?.reset) {
            window.turnstile.reset(widgetIdRef.current);
        }
    };

    useEffect(() => {
        if (shouldLoadTurnstile) return;

        if (window.turnstile?.render) {
            setShouldLoadTurnstile(true);
            return;
        }

        const target = document.getElementById("contact") || containerRef.current;
        if (!target || typeof IntersectionObserver !== "function") {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setShouldLoadTurnstile(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "300px" }
        );

        observer.observe(target);

        return () => {
            observer.disconnect();
        };
    }, [shouldLoadTurnstile]);

    useEffect(() => {
        if (!shouldLoadTurnstile) return;

        let isMounted = true;
        let intervalId = null;

        const renderWidget = () => {
            if (!isMounted || !turnstileRef.current || !window.turnstile?.render) {
                return false;
            }
            if (widgetIdRef.current !== null) {
                return true;
            }

            widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
                sitekey: TURNSTILE_SITE_KEY,
                action: "turnstile-spin-v1",
                theme: "auto",
                callback: (token) => {
                    if (!isMounted) return;
                    setTurnstileToken(token);
                    setStatus((prev) => {
                        if (prev === "error") {
                            setFeedback("");
                            return "idle";
                        }
                        return prev;
                    });
                },
                "expired-callback": () => {
                    if (!isMounted) return;
                    setTurnstileToken("");
                },
                "error-callback": () => {
                    if (!isMounted) return;
                    setTurnstileToken("");
                },
            });

            return true;
        };

        let script = document.querySelector(
            'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
        );

        const handleScriptLoad = () => {
            if (renderWidget() && intervalId !== null) {
                window.clearInterval(intervalId);
                intervalId = null;
            }
        };

        if (!renderWidget()) {
            if (!script) {
                script = document.createElement("script");
                script.src = TURNSTILE_SCRIPT_SRC;
                script.async = true;
                script.defer = true;
                document.head.appendChild(script);
            }
            script.addEventListener("load", handleScriptLoad);

            intervalId = window.setInterval(() => {
                if (renderWidget() && intervalId !== null) {
                    window.clearInterval(intervalId);
                    intervalId = null;
                }
            }, 100);
        }

        return () => {
            isMounted = false;
            if (script) {
                script.removeEventListener("load", handleScriptLoad);
            }
            if (intervalId !== null) {
                window.clearInterval(intervalId);
            }
            if (widgetIdRef.current !== null && window.turnstile?.remove) {
                window.turnstile.remove(widgetIdRef.current);
                widgetIdRef.current = null;
            }
        };
    }, [shouldLoadTurnstile]);

    const handleCopy = () => {
        navigator.clipboard.writeText("me@agprastyo.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (status === "error" || status === "success") {
            setStatus("idle");
            setFeedback("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status === "submitting") return;

        const name = formData.name.trim();
        const email = formData.email.trim();
        const message = formData.message.trim();

        if (!name || !email || !message) {
            setStatus("error");
            setFeedback("Please fill in your name, email, and message.");
            return;
        }

        if (!turnstileToken) {
            setStatus("error");
            setFeedback("Please complete the verification check before sending.");
            return;
        }

        setStatus("submitting");
        setFeedback("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    message,
                    website: formData.website,
                    turnstileToken,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                setStatus("error");
                setFeedback(data.error || "Failed to send message. Please try again.");
                return;
            }

            setStatus("success");
            setFeedback(data.message || "Your message has been sent. Thanks for reaching out!");
            setFormData(INITIAL_FORM);
        } catch {
            setStatus("error");
            setFeedback("Network error. Please check your connection and try again.");
        } finally {
            resetTurnstile();
        }
    };

    const isSubmitting = status === "submitting";

    return (
        <div ref={containerRef} className="space-y-[var(--density-stack)] pt-[var(--density-space-6)] max-w-2xl">
            <h2 className="text-[length:var(--density-text-h2)] font-bold text-foreground mb-[var(--density-space-4)]">Contact</h2>

            <div className="space-y-[var(--density-space-4)]">
                <p className="text-foreground/90 leading-relaxed text-[length:var(--density-text-body)]">
                    Feel free to reach out for collaborations, backend opportunities, or just a friendly hello.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                    {/* Email Card */}
                    <div className="border border-border/50 rounded-md bg-secondary/20 px-[var(--density-card-pad)] py-[var(--density-space-3)] flex flex-col gap-[var(--density-space-2)] flex-1">
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 text-foreground/80 hover:bg-secondary/50 p-1 -ml-1 rounded-md transition-colors">
                                <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                                <a href="mailto:me@agprastyo.com" className="text-[length:var(--density-text-body-sm)] font-mono">me@agprastyo.com</a>
                            </div>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-secondary/40 hover:bg-secondary border border-border/40 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
                                title="Copy email to clipboard"
                                aria-label={copied ? "Copied email address" : "Copy email address"}
                            >
                                {copied ? (
                                    <>
                                        <Check className="w-3.5 h-3.5 text-green-500" />
                                        <span className="text-green-600 dark:text-green-400 font-medium">Copied!</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-3.5 h-3.5" />
                                        <span>Copy</span>
                                    </>
                                )}
                            </button>
                        </div>
                        <div className="flex items-center gap-2.5 text-muted-foreground p-1 -ml-1 text-xs">
                            <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                            <span>Sleman, Yogyakarta, Indonesia</span>
                        </div>
                    </div>

                    {/* Direct LinkedIn Quick Message Card */}
                    <div className="border border-border/50 rounded-md bg-secondary/20 px-[var(--density-card-pad)] py-[var(--density-space-3)] flex flex-col justify-between gap-[var(--density-space-2)] flex-1">
                        <div>
                            <div className="flex items-center gap-2 text-foreground font-medium text-sm mb-1">
                                <Linkedin className="w-4 h-4 text-[#0077b5]" />
                                <span>LinkedIn Message</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Fast response for networking, hiring, or direct discussions.
                            </p>
                        </div>
                        <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="w-full h-8 text-xs font-mono gap-1.5 bg-background hover:bg-secondary border-border/60"
                        >
                            <a
                                href="https://linkedin.com/in/agprastyo"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Message on LinkedIn</span>
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Contact Form */}
                <form
                    className="space-y-[var(--density-space-4)] pt-[var(--density-space-4)]"
                    onSubmit={handleSubmit}
                    onFocusCapture={triggerTurnstileLoad}
                    onPointerDownCapture={triggerTurnstileLoad}
                >
                    {/* Honeypot field for basic bot filtering */}
                    <div className="hidden" aria-hidden="true">
                        <label htmlFor="website">Website</label>
                        <input
                            type="text"
                            id="website"
                            name="website"
                            tabIndex={-1}
                            autoComplete="off"
                            value={formData.website}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--density-grid-gap)]">
                        <div className="space-y-1.5">
                            <label htmlFor="name" className="text-sm font-medium text-foreground/80">Name</label>
                            <Input
                                type="text"
                                id="name"
                                name="name"
                                autoCapitalize="words"
                                autoComplete="name"
                                value={formData.name}
                                onChange={handleChange}
                                disabled={isSubmitting}
                                className="bg-transparent border-border/60 hover:border-border focus:border-border shadow-none rounded-md transition-colors"
                                required
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email</label>
                            <Input
                                type="email"
                                id="email"
                                name="email"
                                autoComplete="email"
                                value={formData.email}
                                onChange={handleChange}
                                disabled={isSubmitting}
                                className="bg-transparent border-border/60 hover:border-border focus:border-border shadow-none rounded-md transition-colors"
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
                        <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            className="bg-transparent border-border/60 hover:border-border focus:border-border shadow-none rounded-md transition-colors resize-y min-h-[120px]"
                            required
                        />
                    </div>
                    {status === "success" && (
                        <div
                            role="status"
                            className="flex items-center gap-2 rounded-md border border-green-500/40 bg-green-500/10 px-3.5 py-2.5 text-sm text-green-700 dark:text-green-400"
                        >
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                            <span>{feedback}</span>
                        </div>
                    )}
                    {status === "error" && (
                        <div
                            role="alert"
                            className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
                        >
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            <span>{feedback}</span>
                        </div>
                    )}
                    <div
                        ref={turnstileRef}
                        data-action="turnstile-spin-v1"
                        className="min-h-[65px]"
                    />
                    <Button
                        type="submit"
                        disabled={isSubmitting || !turnstileToken}
                        className="w-full md:w-auto gap-2 shadow-none font-medium"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4" /> Send Message
                            </>
                        )}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
