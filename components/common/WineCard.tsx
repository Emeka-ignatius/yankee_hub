import Image from "next/image";
import { cn } from "@/lib/utils";

interface WineCardProps {
  name: string;
  producer: string;
  region: string;
  price: number;
  currency: string;
  image: string;
  description: string;
  className?: string;
}

export function WineCard({
  name,
  producer,
  region,
  price,
  currency,
  image,
  description,
  className,
}: WineCardProps) {
  return (
    <div
      className={cn(
        "group overflow-hidden rounded-sm border border-taupe bg-card transition-all duration-300",
        "shadow-[var(--shadow-subtle)] hover:shadow-[var(--shadow-deep)] hover:-translate-y-1",
        className
      )}
    >
      <div className="relative h-[380px] overflow-hidden">
        <Image
          src={image}
          alt={`${name} by ${producer}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
        />
      </div>
      <div className="p-6">
        <p className="font-caption text-gold uppercase tracking-wider mb-1">
          {region}
        </p>
        <h3 className="font-heading font-h3 font-semibold text-foreground">
          {name}
        </h3>
        <p className="text-muted-foreground font-body-sm mt-1">{producer}</p>
        <p className="text-muted-foreground font-body-sm mt-3 line-clamp-2">
          {description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-accent font-semibold text-wine">
            {currency}
            {price.toLocaleString()}
          </span>
          <button className="font-label text-xs text-gold hover:text-wine transition-colors duration-200">
            Learn More →
          </button>
        </div>
      </div>
    </div>
  );
}
