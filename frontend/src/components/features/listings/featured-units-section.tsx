import { Link } from "react-router";
import { ArrowRight, MapPin, Maximize2, ShieldCheck, Users } from "lucide-react";
import { ListingMediaPlaceholder } from "./listing-media-placeholder";
import { formatCurrency } from "@/lib/formatters";
import type { FeaturedPublicRoom } from "./listing-helpers";

interface FeaturedUnitsSectionProps {
  rooms: FeaturedPublicRoom[];
  loading: boolean;
}

/**
 * Clean 3-column room grid matching the scannable 4-part residential card layout:
 * Photo -> Title & Address -> Horizontal Spec Row -> Divider -> Price + quiet arrow.
 */
export function FeaturedUnitsSection({ rooms, loading }: FeaturedUnitsSectionProps) {
  if (loading || rooms.length === 0) return null;

  return (
    <section id="featured-units" aria-label="Available rooms" className="scroll-mt-24 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-fg">
            Rooms open now
          </h2>
          <p className="text-sm sm:text-[15px] text-fg-soft">
            Compare monthly rent, room size, and advance and deposit terms before visiting.
          </p>
        </div>

        <Link
          to="/properties?mode=vacant&tab=rooms"
          className="group inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-edge bg-card px-4 py-2 text-xs sm:text-sm font-semibold text-fg hover:border-edge-strong hover:bg-hover active:scale-[0.97] transition-colors duration-150"
        >
          <span>View all open rooms</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((item) => {
          const { room } = item;
          return (
            <article
              key={room.id}
              className="public-card group flex flex-col overflow-hidden rounded-2xl border border-edge bg-card shadow-card transition-colors duration-200 min-w-0"
            >
              {/* 1. Clean 4:3 Photo */}
              <Link
                to={`/rooms/${room.id}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-inset focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
              >
                {item.previewPhotoUrl ? (
                  <img
                    src={item.previewPhotoUrl}
                    alt={`Room ${room.room_number} at ${item.propertyName}`}
                    loading="lazy"
                    className="public-card-img h-full w-full object-cover transition-transform duration-300 ease-out"
                  />
                ) : (
                  <ListingMediaPlaceholder
                    kind="room"
                    label={`Room ${room.room_number}`}
                    className="h-full w-full"
                  />
                )}

                <span className="absolute left-3.5 top-3.5 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-success-fg shadow-soft backdrop-blur-sm">
                  Available
                </span>
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 space-y-4 min-w-0">
                {/* 2. Title & Address */}
                <div className="space-y-3 min-w-0">
                  <div className="space-y-1 min-w-0">
                    <Link
                      to={`/rooms/${room.id}`}
                      className="block truncate text-[17px] font-semibold tracking-[-0.015em] text-fg hover:text-accent transition-colors duration-150"
                    >
                      Room {room.room_number} &middot; {item.propertyName}
                    </Link>
                    <p className="flex items-center gap-1.5 text-xs sm:text-[13px] text-muted min-w-0">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-faint" />
                      <span className="truncate">
                        {item.propertyAddress}, {item.propertyCity}
                      </span>
                    </p>
                  </div>

                  {/* 3. Single Horizontal Spec Row */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-fg-soft tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-muted" />
                      <span>
                        {room.capacity} {room.capacity === 1 ? "person" : "people"}
                      </span>
                    </span>
                    {room.floor_area != null && (
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-muted" />
                        <span>{room.floor_area} sqm</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-muted">
                      <ShieldCheck className="h-3.5 w-3.5 text-faint" />
                      <span>
                        {room.advance_months}+{room.deposit_months} mo
                      </span>
                    </span>
                  </div>
                </div>

                {/* 4. Hairline Divider + Price & Quiet Arrow */}
                <div className="flex items-end justify-between gap-3 border-t border-edge pt-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-muted">Monthly rent</p>
                    <p className="text-lg font-bold tracking-tight text-fg tabular-nums leading-tight">
                      {formatCurrency(room.rent)}
                      <span className="text-xs font-normal text-muted"> /mo</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to={`/register?room=${room.id}`}
                      className="inline-flex h-9 items-center rounded-xl border border-edge bg-card px-3 text-xs font-semibold text-fg-soft hover:border-edge-strong hover:bg-hover hover:text-fg active:scale-[0.97] transition-colors duration-150"
                    >
                      Apply
                    </Link>
                    <Link
                      to={`/rooms/${room.id}`}
                      aria-label={`View Room ${room.room_number} details`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-inset text-fg hover:bg-accent hover:text-white active:scale-[0.97] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ArrowRight className="public-card-arrow h-4 w-4 transition-transform duration-200 ease-out" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
