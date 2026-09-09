import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, MapPin, Send, Copy, Check } from "lucide-react";

const Contact = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText("me@agprastyo.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-6 pt-6 max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground mb-4">Contact</h2>

            <div className="space-y-4">
                <p className="text-foreground/90 leading-relaxed text-[15px]">
                    Feel free to reach out for collaborations or just a friendly hello.
                </p>

                <div className="border border-border/50 rounded-md bg-secondary/20 px-4 py-3 flex flex-col gap-2 w-fit">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-3 text-foreground/80 hover:bg-secondary/50 p-1.5 -ml-1.5 rounded-md w-fit transition-colors">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <a href="mailto:me@agprastyo.com" className="text-[15px]">me@agprastyo.com</a>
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
                    <div className="flex items-center gap-3 text-foreground/80 p-1.5 -ml-1.5 rounded-md w-fit">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-[15px]">Sleman, Yogyakarta, Indonesia</span>
                    </div>
                </div>

                {/* Simple Form */}
                <form 
                    className="space-y-4 pt-6" 
                    onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const name = formData.get('name');
                        const email = formData.get('email');
                        const message = formData.get('message');
                        const mailtoUrl = `mailto:me@agprastyo.com?subject=Contact from ${name}&body=From: ${name} (${email})%0D%0A%0D%0AMessage:%0D%0A${message}`;
                        window.location.href = mailtoUrl;
                    }}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label htmlFor="name" className="text-sm font-medium text-foreground/80">Name</label>
                            <Input
                                type="text"
                                id="name"
                                name="name"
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
                            className="bg-transparent border-border/60 hover:border-border focus:border-border shadow-none rounded-md transition-colors resize-y min-h-[120px]"
                            required
                        ></Textarea>
                    </div>
                    <Button type="submit" className="w-full md:w-auto gap-2 shadow-none font-medium">
                        <Send className="w-4 h-4" /> Send Message
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Contact;