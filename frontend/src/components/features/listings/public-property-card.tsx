import { Link } from "react-router";
import { ArrowRight, Calendar, DoorOpen, MapPin } from "lucide-react";
import { ListingMediaPlaceholder } from "./listing-media-placeholder";
import { formatCurrency } from "@/lib/formatters";
import type { PublicProperty } from "@/lib/types";

interface PublicPropertyCardProps {
  property: PublicProperty;
  onScheduleVisit: (property: PublicProperty) => void;
}

/**
 * Clean, scannable 4-part property card shared by / and /properties:
 * 1. Crisp 4:3 photo with 1 tidy availability pill
 * 2. Building title & address
 * 3. Single horizontal spec line (rooms & key amenities)
 * 4. Hairline divider -> bold monthly rent left + quiet Book viewing & arrow actions right
 */
export function PublicPropertyCard({ property, onScheduleVisit }: PublicPropertyCardProps) {
  const topAmenities = property.amenities.slice(0, 2).join(" · ");

  return (
    <article className="public-card group flex flex-col overflow-hidden rounded-2xl border border-edge bg-card shadow-card transition-colors duration-200">
      {/* 1. Clean 4:3 Photo */}
      <Link
        to={`/properties/${property.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-inset focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        {property.cover_photo_url ? (
          <img
            src={property.cover_photo_url}
            alt={property.name}
            loading="lazy"
            className="public-card-img h-full w-full object-cover transition-transform duration-300 ease-out"
          />
        ) : (
          <ListingMediaPlaceholder
            kind="property"
            label="View building & rooms"
            className="h-full w-full"
          />
        )}

        <span className="absolute left-3.5 top-3.5 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-fg shadow-soft backdrop-blur-sm tabular-nums">
          {property.available_rooms_count > 0
            ? `${property.available_rooms_count} Open ${
                property.available_rooms_count === 1 ? "Room" : "Rooms"
              }`
            : "All Leased"}
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4 min-w-0">
        {/* 2. Title & Address */}
        <div className="space-y-3 min-w-0">
          <div className="space-y-1 min-w-0">
            <Link
              to={`/properties/${property.id}`}
              className="block truncate text-[17px] font-semibold tracking-[-0.015em] text-fg hover:text-accent transition-colors duration-150"
            >
              {property.name}
            </Link>
            <p className="flex items-center gap-1.5 text-xs sm:text-[13px] text-muted min-w-0">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-faint" />
              <span className="truncate">
                {property.address}, {property.city}
              </span>
            </p>
          </div>

          {/* 3. Single Horizontal Spec Row */}
          <div className="flex items-center gap-3 text-xs text-fg-soft min-w-0">
            <span className="inline-flex shrink-0 items-center gap-1.5 font-medium tabular-nums">
              <DoorOpen className="h-3.5 w-3.5 text-muted" />
              <span>
                {property.listed_rooms_count}{" "}
                {property.listed_rooms_count === 1 ? "room" : "rooms"}
              </span>
            </span>
            {topAmenities && (
              <>
                <span aria-hidden="true" className="text-edge-strong">
                  &middot;
                </span>
                <span className="truncate text-muted" title={property.amenities.join(" · ")}>
                  {topAmenities}
                </span>
              </>
            )}
          </div>
        </div>

        {/* 4. Hairline Divider + Price & Quiet Actions */}
        <div className="flex items-end justify-between gap-3 border-t border-edge pt-4">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted">Starting rent</p>
            {property.starting_rent != null ? (
              <p className="text-lg font-bold tracking-tight text-fg tabular-nums leading-tight">
                {formatCurrency(property.starting_rent)}
                <span className="text-xs font-normal text-muted"> /mo</span>
              </p>
            ) : (
              <p className="text-sm font-semibold text-fg-soft">View rates</p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onScheduleVisit(property)}
              aria-label={`Book a viewing for ${property.name}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-edge bg-card px-3 text-xs font-semibold text-fg-soft hover:border-edge-strong hover:bg-hover hover:text-fg active:scale-[0.97] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Calendar className="h-3.5 w-3.5 text-muted" />
              <span>Visit</span>
            </button>

            <Link
              to={`/properties/${property.id}`}
              aria-label={`View rooms in ${property.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-inset text-fg hover:bg-accent hover:text-white active:scale-[0.97] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowRight className="public-card-arrow h-4 w-4 transition-transform duration-200 ease-out" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
