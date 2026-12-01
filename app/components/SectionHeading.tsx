import { cn } from "~/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string | null;
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "mb-4 text-xs font-semibold uppercase tracking-[0.24em]",
          light ? "text-lime-300" : "text-emerald-700",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl",
          light ? "text-white" : "text-[#14211c]",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-xl text-sm leading-7 sm:text-base",
            light ? "text-white/65" : "text-[#66736d]",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
