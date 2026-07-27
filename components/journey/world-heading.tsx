import { cn } from "@/lib/cn";

export function WorldHeading({
  number,
  eyebrow,
  title,
  summary,
  className,
}: {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  summary?: string;
  className?: string;
}) {
  return (
    <header className={cn("world-heading", className)}>
      <div className="world-heading__meta">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {summary ? <p>{summary}</p> : null}
    </header>
  );
}
