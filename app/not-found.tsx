import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-label text-xs text-gold tracking-[0.2em] mb-4">
        Page Not Found
      </p>
      <h1
        className="font-display text-wine"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        404
      </h1>
      <p className="mt-4 font-body-lg text-muted-foreground max-w-md">
        The page you&apos;re looking for doesn&apos;t exist. Perhaps a glass of
        wine will help?
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-sm bg-wine px-8 py-3 font-accent text-sm font-semibold text-cream transition-all duration-300 hover:bg-gold hover:text-obsidian hover:-translate-y-0.5"
      >
        Return Home
      </Link>
    </div>
  );
}
