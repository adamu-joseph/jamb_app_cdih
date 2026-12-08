import { renderToString } from "katex";

interface MathTextProps {
  children: string;
  className?: string;
}

export function MathText({ children, className }: MathTextProps) {
  const parts = children.split(/(\$[^$]+\$)/g);
  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith("$") && part.endsWith("$")) {
          const html = renderToString(part.slice(1, -1), { throwOnError: false, trust: false });
          return <span key={`${index}-${part}`} dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <span key={`${index}-${part}`}>{part}</span>;
      })}
    </span>
  );
}