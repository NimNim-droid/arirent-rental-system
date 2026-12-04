import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  DoorOpen,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatCurrency } from "@/lib/formatters";
import type { PublicProperty } from "@/lib/types";
import { buildPropertiesCatalogUrl, type FeaturedPublicRoom } from "./listing-helpers";

const QUICK_LINKS: Array<{ to: string; label: string }> = [
  { to: buildPropertiesCatalogUrl({ mode: "vacant", tab: "rooms" }), label: "Open rooms" },
  { to: buildPropertiesCatalogUrl({ mode: "solo", tab: "rooms" }), label: "1 person" },
  { to: buildPropertiesCatalogUrl({ mode: "shared", tab: "rooms" }), label: "2+ people" },
  { to: "/register", label: "Apply online" },
];

interface PublicMobileHomeProps {
  listings: PublicProperty[];
  featuredRooms: FeaturedPublicRoom[];
  loading: boolean;
  totalVacant: number;
  lowestRent?: number | null;
  searchInput: string;
  onSearchChange: (value: string) => void;
  activeFilterCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  onOpenFilterSheet: () => void;
  city: string;
  maxRent: string;
  capacity: string;
}

/**
 * Clean, modern mobile & tablet home layout (< lg):
 * - Edge-to-edge architectural residence hero flowing cleanly beneath the transparent header
 * - Modern Plus Jakarta Sans headline + focused 1-primary / 1-secondary vertical CTA flow
 * - Curved rising content sheet with 16px search bar, quiet pills, and scannable white swipe cards
 */
export function PublicMobileHome({
  listings,
  featuredRooms,
  loading,
  totalVacant,
  lowestRent = null,
  searchInput,
  onSearchChange,
  activeFilterCount,
  hasActiveFilters,
  onClearFilters,
  onOpenFilterSheet,
  city,
  maxRent,
  capacity,
}: PublicMobileHomeProps) {
  const navigate = useNavigate();
  const [heroImageError, setHeroImageError] = useState(false);

  const catalogUrl = buildPropertiesCatalogUrl({
    q: searchInput,
    city,
    maxRent,
    capacity,
  });

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate(catalogUrl);
  };

  const singleBuilding = listings.length === 1;
  const singleRoom = featuredRooms.length === 1;

  return (
    <div className="lg:hidden">
      {/* 1. Edge-to-Edge Immersive Hero (clears fixed transparent header cleanly) */}
      <section className="relative overflow-hidden bg-brand-navy text-white min-h-[460px] sm:min-h-[500px] flex flex-col justify-between">
        {!heroImageError ? (
          <>
            <img
              src="/images/hero-residence.jpg"
              alt="Two-storey Philippine residential apartment homes at AriRent"
              fetchPriority="high"
              decoding="async"
              onError={() => setHeroImageError(true)}
              className="absolute inset-0 h-full w-full object-cover object-[56%_58%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-brand-navy/80 via-brand-navy/48 to-brand-navy/92"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-brand-navy to-accent-strong"
          />
        )}

        {/* Top Modern Copy */}
        <div
          className="relative z-10 mx-auto w-full max-w-lg md:max-w-3xl px-5 sm:px-6 pt-24 sm:pt-28 space-y-3"
          style={{ paddingTop: "calc(5.5rem + env(safe-area-inset-top, 0px))" }}
        >
          {!loading && totalVacant > 0 && (
            <p className="public-hero-enter inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/95 backdrop-blur-md tabular-nums">
              {totalVacant} {totalVacant === 1 ? "room" : "rooms"} open now
              {lowestRent != null ? ` · From ${formatCurrency(lowestRent)}/mo` : ""}
            </p>
          )}
          <h1 className="public-hero-enter text-[34px] sm:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-white max-w-md">
            Find your next room,{" "}
            <span className="text-brand-gold-on-dark">real price</span> up front.
          </h1>
          <p className="public-hero-enter-delay-1 max-w-sm text-sm sm:text-[15px] leading-relaxed text-white/85">
            Monthly rent, advance, and deposit listed openly before you visit.
          </p>
        </div>

        {/* Bottom Focused Action Stack */}
        <div className="public-hero-enter-delay-2 relative z-10 mx-auto w-full max-w-lg md:max-w-3xl px-5 sm:px-6 pt-10 pb-12 space-y-2.5">
          <Link
            to={buildPropertiesCatalogUrl({ mode: "vacant", tab: "rooms" })}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-brand-navy shadow-pop hover:bg-white/95 active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <span>Browse open rooms</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            href="/#contact"
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium text-white/90 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <CalendarCheck2 className="h-4 w-4 text-brand-gold-on-dark" />
            <span>Book an in-person viewing</span>
          </a>
        </div>
      </section>

      {/* 2. Curved Rising Content Sheet */}
      <div className="relative z-10 -mt-6 rounded-t-[28px] bg-app shadow-[0_-10px_28px_-8px_rgba(15,23,42,0.16)]">
        <div className="mx-auto max-w-lg md:max-w-3xl px-4 sm:px-6 pt-6 pb-2 space-y-8">
          {/* Search Bar (16px prevents iOS zoom) + Filter Trigger + Quiet Pills */}
          <div className="space-y-3">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <input
                  type="text"
                  inputMode="search"
                  enterKeyHint="search"
                  value={searchInput}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Building, city, or street"
                  aria-label="Search properties"
                  className="w-full h-12 rounded-xl border border-edge bg-card pl-10 pr-9 text-base sm:text-sm text-fg shadow-soft placeholder:text-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors duration-150"
                />
                {searchInput.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full text-muted hover:bg-hover hover:text-fg cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenFilterSheet}
                aria-label="Open property filters"
                className="relative inline-flex h-12 shrink-0 items-center gap-1.5 rounded-xl border border-edge bg-card px-3.5 text-sm font-semibold text-fg shadow-soft hover:border-edge-strong hover:bg-hover active:scale-[0.97] transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <SlidersHorizontal className="h-4 w-4 text-fg-soft" />
                <span>Filter</span>
                {activeFilterCount > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </form>

            {searchInput.trim().length > 0 && (
              <div className="flex items-center justify-between gap-2 border-b border-edge pb-2 text-xs">
                <span className="text-fg-soft truncate">
                  <strong className="font-semibold text-fg tabular-nums">{listings.length}</strong>{" "}
                  {listings.length === 1 ? "match" : "matches"} for &ldquo;{searchInput.trim()}&rdquo;
                </span>
                <Link
                  to={catalogUrl}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-fg"
                >
                  <span>See all</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}

            <nav
              aria-label="Quick links"
              className="-mx-4 sm:-mx-6 flex items-center gap-2 overflow-x-auto px-4 sm:px-6 pb-0.5 no-scrollbar"
            >
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="shrink-0 rounded-full border border-edge bg-card px-3.5 py-2 text-xs font-semibold text-fg-soft hover:border-edge-strong hover:text-fg active:scale-[0.97] transition-colors duration-150 whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* 3. Managed Buildings (Scannable White Cards in Horizontal Carousel / 2-col Tablet Grid) */}
          <section aria-label="Managed buildings" className="space-y-4">
            <div className="flex items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold tracking-[-0.02em] text-fg">
                  Managed buildings
                </h2>
                {!loading && (
                  <p className="text-xs sm:text-sm text-muted tabular-nums">
                    {listings.length} {listings.length === 1 ? "property" : "properties"} &middot;{" "}
                    {totalVacant} open {totalVacant === 1 ? "room" : "rooms"}
                  </p>
                )}
              </div>
              <Link
                to="/properties"
                className="inline-flex items-center gap-1 py-1 text-xs sm:text-sm font-semibold text-fg hover:text-accent transition-colors duration-150"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="-mx-4 sm:-mx-6 flex gap-4 overflow-hidden px-4 sm:px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2">
                <Skeleton className="h-64 w-[264px] md:w-full shrink-0 rounded-2xl" />
                <Skeleton className="h-64 w-[264px] md:w-full shrink-0 rounded-2xl" />
              </div>
            ) : listings.length === 0 ? (
              <div className="rounded-2xl border border-edge bg-card p-6 text-center space-y-3 shadow-card">
                <p className="text-sm text-fg-soft">
                  {hasActiveFilters
                    ? "No open properties match your current search or filters."
                    : "All rooms are currently occupied. Check back soon or contact management below."}
                </p>
                {hasActiveFilters && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={onClearFilters}
                    className="h-10 rounded-xl px-4"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset filters</span>
                  </Button>
                )}
              </div>
            ) : (
              <div
                className={cn(
                  singleBuilding
                    ? "block"
                    : "-mx-4 sm:-mx-6 flex gap-4 overflow-x-auto px-4 sm:px-6 pb-2 snap-x snap-mandatory no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible"
                )}
              >
                {listings.slice(0, 8).map((property) => (
                  <Link
                    key={property.id}
                    to={`/properties/${property.id}`}
                    className={cn(
                      "flex flex-col overflow-hidden rounded-2xl border border-edge bg-card shadow-card active:scale-[0.98] transition-transform duration-150",
                      singleBuilding ? "w-full" : "w-[268px] shrink-0 snap-start md:w-auto"
                    )}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-inset">
                      {property.cover_photo_url ? (
                        <img
                          src={property.cover_photo_url}
                          alt={property.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-muted">
                          <Building2 className="h-5 w-5 stroke-[1.5]" />
                          <span className="text-xs">Photo pending</span>
                        </div>
                      )}

                      <span className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-xs font-semibold text-fg shadow-soft backdrop-blur-sm tabular-nums">
                        {property.available_rooms_count > 0
                          ? `${property.available_rooms_count} Open`
                          : "Full"}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 space-y-3 min-w-0">
                      <div className="space-y-1 min-w-0">
                        <p className="truncate text-[15px] font-semibold text-fg">{property.name}</p>
                        <p className="flex items-center gap-1 text-xs text-muted min-w-0">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-faint" />
                          <span className="truncate">
                            {property.address ? `${property.address}, ${property.city}` : property.city}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-edge pt-3">
                        {property.starting_rent != null ? (
                          <p className="text-base font-bold text-fg tabular-nums">
                            {formatCurrency(property.starting_rent)}
                            <span className="text-xs font-normal text-muted"> /mo</span>
                          </p>
                        ) : (
                          <span className="text-xs font-semibold text-fg-soft">View rates</span>
                        )}
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-inset text-fg">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}

                {listings.length > 2 && (
                  <Link
                    to="/properties"
                    className="flex w-[144px] shrink-0 snap-start flex-col items-center justify-center gap-2 rounded-2xl border border-edge bg-card p-4 text-center text-fg shadow-card active:scale-[0.98] transition-transform duration-150 md:hidden"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-inset text-fg">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold tabular-nums">
                      View all ({listings.length})
                    </span>
                  </Link>
                )}
              </div>
            )}
          </section>

          {/* 4. Open Rooms Ready */}
          {!loading && featuredRooms.length > 0 && (
            <section aria-label="Open rooms ready to view" className="space-y-4">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-fg">
                    Rooms open now
                  </h2>
                  <p className="text-xs sm:text-sm text-muted">Compare rent, size, and capacity</p>
                </div>
                <Link
                  to={buildPropertiesCatalogUrl({ mode: "vacant", tab: "rooms" })}
                  className="inline-flex items-center gap-1 py-1 text-xs sm:text-sm font-semibold text-fg hover:text-accent transition-colors duration-150"
                >
                  <span>View all</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div
                className={cn(
                  singleRoom
                    ? "block"
                    : "-mx-4 sm:-mx-6 flex gap-4 overflow-x-auto px-4 sm:px-6 pb-2 snap-x snap-mandatory no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible"
                )}
              >
                {featuredRooms.map((item) => (
                  <Link
                    key={item.room.id}
                    to={`/rooms/${item.room.id}`}
                    className={cn(
                      "flex flex-col overflow-hidden rounded-2xl border border-edge bg-card shadow-card active:scale-[0.98] transition-transform duration-150",
                      singleRoom ? "w-full" : "w-[268px] shrink-0 snap-start md:w-auto"
                    )}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-inset">
                      {item.previewPhotoUrl ? (
                        <img
                          src={item.previewPhotoUrl}
                          alt={`Room ${item.room.room_number} at ${item.propertyName}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-muted">
                          <DoorOpen className="h-5 w-5 stroke-[1.5]" />
                          <span className="text-xs">Room {item.room.room_number}</span>
                        </div>
                      )}

                      <span className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-xs font-semibold text-success-fg shadow-soft backdrop-blur-sm">
                        Available
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 space-y-3 min-w-0">
                      <div className="space-y-1 min-w-0">
                        <p className="truncate text-[15px] font-semibold text-fg">
                          Room {item.room.room_number} &middot; {item.propertyName}
                        </p>
                        <p className="truncate text-xs text-muted tabular-nums">
                          {item.room.capacity} {item.room.capacity === 1 ? "person" : "people"}
                          {item.room.floor_area != null ? ` · ${item.room.floor_area} sqm` : ""}
                          {` · ${item.propertyCity}`}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-edge pt-3">
                        <p className="text-base font-bold text-fg tabular-nums">
                          {formatCurrency(item.room.rent)}
                          <span className="text-xs font-normal text-muted"> /mo</span>
                        </p>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-inset text-fg">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
