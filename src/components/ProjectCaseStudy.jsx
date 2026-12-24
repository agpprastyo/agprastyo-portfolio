import InlineText from "./InlineText";

const ProjectCaseStudy = ({ caseStudy, theme = "light" }) => {
    if (!caseStudy) return null;

    const dark = theme === "dark";
    const sectionClass = dark
        ? "space-y-2.5 border border-zinc-800 bg-black/30 p-2.5"
        : "space-y-3 rounded-lg border border-border/60 bg-secondary/20 p-4";
    const headingClass = dark
        ? "font-mono text-[10px] font-black uppercase tracking-wider text-[#a3e635]"
        : "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground";
    const decisionClass = dark
        ? "space-y-1.5 border border-zinc-800 bg-[#101014] p-2.5"
        : "space-y-1.5 rounded-md border border-border/60 bg-background/70 p-3";
    const decisionTitleClass = dark
        ? "font-mono text-[11px] font-bold leading-snug text-zinc-100"
        : "text-sm font-semibold leading-snug text-foreground";
    const tradeoffClass = dark
        ? "inline-block border border-[#f43f5e]/60 bg-[#f43f5e]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#fb7185]"
        : "inline-block rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400";
    const bodyClass = dark
        ? "font-sans text-[11px] leading-relaxed text-zinc-400"
        : "text-[13px] leading-relaxed text-muted-foreground";
    const listTextClass = dark
        ? "min-w-0 font-sans text-[11px] leading-relaxed text-zinc-300"
        : "min-w-0 text-[13px] leading-relaxed text-foreground/90";
    const bulletClass = dark
        ? "mt-0.5 flex-shrink-0 font-mono text-[10px] font-bold text-[#a3e635]"
        : "mt-0.5 flex-shrink-0 text-muted-foreground";

    return (
        <div className={`min-w-0 ${dark ? "space-y-3 font-mono" : "space-y-4"}`}>
            {caseStudy.lead && (
                <p className={dark ? "font-sans text-xs leading-relaxed text-zinc-300" : "text-sm leading-relaxed text-foreground/90"}>
                    <InlineText
                        text={caseStudy.lead}
                        strongClassName={dark ? "font-semibold text-white" : "font-semibold text-foreground"}
                        codeClassName={
                            dark
                                ? "bg-zinc-900 px-1 py-0.5 font-mono text-[0.9em] text-[#a3e635]"
                                : "rounded bg-secondary/80 px-1 py-0.5 font-mono text-[0.9em] text-foreground"
                        }
                    />
                </p>
            )}

            {caseStudy.sections?.map((section) => (
                <section key={section.id} className={sectionClass}>
                    <h3 className={headingClass}>{section.title}</h3>
                    {section.intro && (
                        <p className={bodyClass}>
                            <InlineText
                                text={section.intro}
                                strongClassName={dark ? "font-semibold text-white" : "font-semibold text-foreground"}
                                codeClassName={
                                    dark
                                        ? "bg-zinc-900 px-1 py-0.5 font-mono text-[0.9em] text-[#a3e635]"
                                        : "rounded bg-secondary/80 px-1 py-0.5 font-mono text-[0.9em] text-foreground"
                                }
                            />
                        </p>
                    )}

                    {section.decisions?.length > 0 && (
                        <div className={dark ? "grid gap-2" : "grid gap-2.5 sm:grid-cols-2"}>
                            {section.decisions.map((decision) => (
                                <article key={decision.title} className={decisionClass}>
                                    <div className="flex flex-wrap items-start justify-between gap-1.5">
                                        <h4 className={decisionTitleClass}>{decision.title}</h4>
                                        {decision.tradeoff && (
                                            <span className={tradeoffClass}>
                                                Trade-off: {decision.tradeoff}
                                            </span>
                                        )}
                                    </div>
                                    <p className={bodyClass}>
                                        <InlineText
                                            text={decision.body}
                                            strongClassName={dark ? "font-semibold text-white" : "font-semibold text-foreground"}
                                            codeClassName={
                                                dark
                                                    ? "bg-zinc-900 px-1 py-0.5 font-mono text-[0.9em] text-[#a3e635]"
                                                    : "rounded bg-secondary/80 px-1 py-0.5 font-mono text-[0.9em] text-foreground"
                                            }
                                        />
                                    </p>
                                </article>
                            ))}
                        </div>
                    )}

                    {section.bullets?.length > 0 && (
                        <ul className={dark ? "space-y-1.5" : "space-y-2"}>
                            {section.bullets.map((bullet, index) => {
                                const text =
                                    typeof bullet === "string"
                                        ? bullet
                                        : `**${bullet.label}:** ${bullet.text}`;

                                return (
                                    <li key={index} className="flex items-start gap-2">
                                        <span className={bulletClass} aria-hidden="true">
                                            {dark ? ">" : "•"}
                                        </span>
                                        <span className={listTextClass}>
                                            <InlineText
                                                text={text}
                                                strongClassName={dark ? "font-bold text-zinc-100" : "font-semibold text-foreground"}
                                                codeClassName={
                                                    dark
                                                        ? "bg-zinc-900 px-1 py-0.5 font-mono text-[0.9em] text-[#a3e635]"
                                                        : "rounded bg-secondary/80 px-1 py-0.5 font-mono text-[0.9em] text-foreground"
                                                }
                                            />
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    )}

                    {section.paragraphs?.map((paragraph, index) => (
                        <p key={index} className={bodyClass}>
                            <InlineText
                                text={paragraph}
                                strongClassName={dark ? "font-semibold text-white" : "font-semibold text-foreground"}
                                codeClassName={
                                    dark
                                        ? "bg-zinc-900 px-1 py-0.5 font-mono text-[0.9em] text-[#a3e635]"
                                        : "rounded bg-secondary/80 px-1 py-0.5 font-mono text-[0.9em] text-foreground"
                                }
                            />
                        </p>
                    ))}
                </section>
            ))}
        </div>
    );
};

export default ProjectCaseStudy;
