import { Link } from "react-router";
import { Building2, Calendar, DoorOpen, MapPin } from "lucide-react";
import { formatCompactCurrency } from "@/lib/formatters";
import type { PublicProperty } from "@/lib/types";

interface PublicPropertyRowCardProps {
  property: PublicProperty;
  onScheduleVisit: (property: PublicProperty) => void;
}

/**
 * Clean horizontal building row card optimized for fast scanning on phones.
 */
export function PublicPropertyRowCard({
  property,
  onScheduleVisit,
}: PublicPropertyRowCardProps) {
  return (
    <article className="flex items-stretch gap-3 rounded-2xl border border-edge bg-card p-2 pr-3 shadow-soft transition-colors duration-150 hover:border-edge-strong">
      {/* Concentric Square Thumbnail */}
      <Link
        to={`/properties/${property.id}`}
        className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-lg bg-inset ring-1 ring-inset ring-black/8 dark:ring-white/10"
      >
        {property.cover_photo_url ? (
          <img
            src={property.cover_photo_url}
            alt={property.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-faint">
            <Building2 className="h-5 w-5 stroke-[1.5]" />
          </div>
        )}

        <span className="absolute left-1.5 bottom-1.5 rounded-full bg-card/95 px-2 py-0.5 text-[10px] font-semibold text-fg shadow-soft backdrop-blur-sm tabular-nums">
          {property.available_rooms_count > 0
            ? `${property.available_rooms_count} open`
            : "Full"}
        </span>
      </Link>

      {/* Scannable Metadata Column */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={`/properties/${property.id}`}
              title={property.name}
              className="block truncate text-[15px] font-semibold tracking-[-0.01em] text-fg hover:text-accent transition-colors duration-150"
            >
              {property.name}
            </Link>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted min-w-0">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-faint" />
              <span className="truncate">
                {property.address ? `${property.address}, ${property.city}` : property.city}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onScheduleVisit(property)}
            title={`Book viewing for ${property.name}`}
            aria-label={`Book viewing for ${property.name}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-edge bg-card text-fg-soft hover:border-edge-strong hover:bg-hover hover:text-fg active:scale-[0.97] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Calendar className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1.5">
          {property.starting_rent != null ? (
            <p className="text-[15px] font-bold tracking-[-0.01em] text-fg tabular-nums leading-tight">
              <span className="text-xs font-normal text-muted">From </span>
              {formatCompactCurrency(property.starting_rent)}
              <span className="text-xs font-normal text-muted">/mo</span>
            </p>
          ) : (
            <p className="text-xs font-semibold text-fg-soft">View rates</p>
          )}

          <p className="inline-flex shrink-0 items-center gap-1 text-xs text-muted tabular-nums">
            <DoorOpen className="h-3.5 w-3.5 text-faint" />
            <span>
              {property.listed_rooms_count}{" "}
              {property.listed_rooms_count === 1 ? "room" : "rooms"}
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}
