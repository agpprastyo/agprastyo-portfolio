import InlineText from "./InlineText";

const strongClass = "font-semibold text-foreground";
const codeClass =
    "rounded bg-secondary px-1 py-0.5 font-mono text-[0.9em] text-foreground";

const ProjectCaseStudy = ({ caseStudy }) => {
    if (!caseStudy) return null;

    const sections = caseStudy.sections || [];

    return (
        <div className="min-w-0 space-y-9">
            {caseStudy.lead && (
                <p className="max-w-[70ch] text-[16px] leading-8 text-foreground/85 sm:text-[17px]">
                    <InlineText
                        text={caseStudy.lead}
                        strongClassName={strongClass}
                        codeClassName={codeClass}
                    />
                </p>
            )}

            {sections.map((section) => (
                <section
                    key={section.id}
                    data-case-study-section={section.id}
                    className="min-w-0"
                >
                    <div className="mb-4 flex items-center gap-3">
                        <h3 className="text-xl font-semibold tracking-tight text-foreground">
                            {section.title}
                        </h3>
                        <span className="h-px flex-1 bg-border/60" aria-hidden="true" />
                    </div>

                    {section.intro && (
                        <p className="mb-4 max-w-[68ch] text-[15px] leading-7 text-muted-foreground">
                            <InlineText
                                text={section.intro}
                                strongClassName={strongClass}
                                codeClassName={codeClass}
                            />
                        </p>
                    )}

                    {section.paragraphs?.length > 0 && (
                        <div className="space-y-4">
                            {section.paragraphs.map((paragraph, index) => (
                                <p
                                    key={index}
                                    className="max-w-[70ch] text-[15px] leading-7 text-foreground/85"
                                >
                                    <InlineText
                                        text={paragraph}
                                        strongClassName={strongClass}
                                        codeClassName={codeClass}
                                    />
                                </p>
                            ))}
                        </div>
                    )}

                    {section.decisions?.length > 0 && (
                        <div className="space-y-3">
                            {section.decisions.map((decision) => (
                                <article
                                    key={decision.title}
                                    className="rounded-xl border border-border/60 bg-secondary/20 p-4 sm:p-5"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <h4 className="text-[15px] font-semibold leading-snug text-foreground">
                                            {decision.title}
                                        </h4>
                                        {decision.tradeoff && (
                                            <span className="inline-flex items-center rounded-md border border-border/60 bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                                                Trade-off: {decision.tradeoff}
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-2 max-w-[72ch] text-[14px] leading-7 text-foreground/80">
                                        <InlineText
                                            text={decision.body}
                                            strongClassName={strongClass}
                                            codeClassName={codeClass}
                                        />
                                    </p>
                                </article>
                            ))}
                        </div>
                    )}

                    {section.bullets?.length > 0 && (
                        <ul className="space-y-3">
                            {section.bullets.map((bullet, index) => {
                                const text =
                                    typeof bullet === "string"
                                        ? bullet
                                        : bullet.label
                                            ? `**${bullet.label}:** ${bullet.text}`
                                            : bullet.text;

                                return (
                                    <li key={index} className="flex items-start gap-3">
                                        <span
                                            className="mt-[0.65rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-muted-foreground/50"
                                            aria-hidden="true"
                                        />
                                        <span className="min-w-0 max-w-[72ch] text-[14px] leading-7 text-foreground/85">
                                            <InlineText
                                                text={text}
                                                strongClassName={strongClass}
                                                codeClassName={codeClass}
                                            />
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </section>
            ))}
        </div>
    );
};

export default ProjectCaseStudy;
