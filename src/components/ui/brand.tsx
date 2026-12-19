import Image from "next/image";
import Link from "next/link";
import { img, business } from "@/lib/site";

/**
 * Typographic wordmark lockup — crisp at any size and legible on the dark
 * green nav. Used in the header and footer.
 */
export function Wordmark({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const main = tone === "light" ? "text-cream" : "text-green";
  const sub = tone === "light" ? "text-gold-soft" : "text-gold";
  return (
    <Link
      href="/"
      aria-label="Chip Shots Golf Club, home"
      className={`group inline-flex flex-col leading-none ${className}`}
    >
      <span
        className={`font-display text-[1.3rem] font-semibold uppercase tracking-[0.16em] sm:text-[1.45rem] ${main}`}
      >
        Chip Shots
      </span>
      <span
        className={`mt-1.5 whitespace-nowrap text-[0.5rem] font-normal uppercase tracking-[0.14em] min-[400px]:tracking-[0.2em] sm:text-[0.56rem] ${sub}`}
      >
        {business.tagline}
      </span>
    </Link>
  );
}

/**
 * The Chip Shots Golf Club CS monogram, presented on a light "coaster" surface
 * so it reads as an intentional emblem. Use on cream / dark sections.
 */
export function Crest({
  size = 132,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-2xl bg-cream shadow-[0_14px_40px_-18px_rgba(20,40,25,0.5)] ring-1 ring-gold/30 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={img.logo}
        alt={`${business.name} logo`}
        width={size - 18}
        height={size - 18}
        className="h-auto w-[82%] object-contain"
      />
    </div>
  );
}
