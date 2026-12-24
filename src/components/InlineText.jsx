const TOKEN_PATTERN = /(\*\*[^*]+\*\*|`[^`]+`)/g;

const InlineText = ({
    text,
    strongClassName = "font-semibold text-foreground",
    codeClassName = "rounded bg-secondary/80 px-1 py-0.5 font-mono text-[0.9em] text-foreground"
}) => {
    if (!text) return null;

    const parts = String(text).split(TOKEN_PATTERN);

    return parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <strong key={index} className={strongClassName}>
                    {part.slice(2, -2)}
                </strong>
            );
        }

        if (part.startsWith("`") && part.endsWith("`")) {
            return (
                <code key={index} className={codeClassName}>
                    {part.slice(1, -1)}
                </code>
            );
        }

        return <span key={index}>{part}</span>;
    });
};

export default InlineText;
