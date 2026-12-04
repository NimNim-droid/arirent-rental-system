import { useState, type ReactNode } from "react";
import { formatCompactCurrency } from "@/lib/formatters";

interface PublicHeroSectionProps {
  totalBuildings: number;
  totalVacant: number;
  lowestRent?: number | null;
  loading: boolean;
  onExploreClick: () => void;
  /** Optional embedded horizontal search bar anchored cleanly inside the hero. */
  children?: ReactNode;
}

/**
 * Full-bleed desktop architectural hero (lg+):
 * Edge-to-edge residence photograph behind the transparent top header,
 * centered modern sans-serif headline + concise premise + clean white search bar.
 */
export function PublicHeroSection({
  totalVacant,
  lowestRent = null,
  loading,
  children,
}: PublicHeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative overflow-hidden bg-brand-navy text-white">
      {/* Full-bleed architectural photograph */}
      {!imageError ? (
        <>
          <img
            src="/images/hero-residence.jpg"
            alt="Two-storey Philippine residential apartment homes at AriRent"
            fetchPriority="high"
            decoding="async"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-[center_58%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-brand-navy/74 via-brand-navy/52 to-brand-navy/84"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-brand-navy to-accent-strong"
        />
      )}

      {/* Centered Modern Hero Content + Embedded Search */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-32 pb-20 xl:pt-36 xl:pb-24 text-center">
        <div className="mx-auto max-w-2xl space-y-5">
          {!loading && totalVacant > 0 && (
            <div className="public-hero-enter inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/95 backdrop-blur-md tabular-nums">
              {totalVacant} {totalVacant === 1 ? "room" : "rooms"} open now
              {lowestRent != null ? ` · Starting at ${formatCompactCurrency(lowestRent)}/mo` : ""}
            </div>
          )}

          <h1 className="public-hero-enter text-5xl xl:text-[56px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
            Find your next room,{" "}
            <span className="text-brand-gold-on-dark">real price</span> up front.
          </h1>

          <p className="public-hero-enter-delay-1 mx-auto max-w-xl text-base xl:text-[17px] leading-relaxed text-white/84">
            Compare monthly rent, advance, and deposit before you inquire. Inspect the building
            in person with management, then apply online when ready.
          </p>
        </div>

        {/* Embedded White Search Bar */}
        {children && (
          <div className="public-hero-enter-delay-2 mt-10 text-left">{children}</div>
        )}
      </div>
    </section>
  );
}
