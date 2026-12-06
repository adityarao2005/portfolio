import type { ReactNode } from "react";

interface FormattedTextProps {
    text: string;
    boldClassName?: string;
}

/**
 * Renders inline markdown **bold** segments safely as <strong> elements
 * without using dangerouslySetInnerHTML.
 */
export default function FormattedText({
    text,
    boldClassName = "font-semibold text-foreground",
}: FormattedTextProps) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);

    return (
        <>
            {parts.map((part, idx): ReactNode => {
                if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
                    return (
                        <strong key={idx} className={boldClassName}>
                            {part.slice(2, -2)}
                        </strong>
                    );
                }
                return part;
            })}
        </>
    );
}
