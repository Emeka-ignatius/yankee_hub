import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <h2 className="font-h2 font-heading font-semibold text-wine">{title}</h2>
      {subtitle && (
        <p className="mt-4 font-body-lg text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
