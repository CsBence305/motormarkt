import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  eyebrowClassName?: string;
  className?: string;
  children?: React.ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  eyebrowClassName = "text-violet-blue",
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p
        className={cn(
          "text-sm font-bold uppercase tracking-[.18em]",
          eyebrowClassName,
        )}
      >
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children}
    </div>
  );
}
