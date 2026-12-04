import { Link } from "react-router";
import { ArrowRight, MapPin, Maximize2, ShieldCheck, Users } from "lucide-react";
import { ListingMediaPlaceholder } from "./listing-media-placeholder";
import { formatCurrency } from "@/lib/formatters";
import { formatRoomLabel, type FeaturedPublicRoom } from "./listing-helpers";

interface PublicRoomCardProps {
  item: FeaturedPublicRoom;
}

/**
 * Clean 4-part desktop room card shared by the landing page (/) and catalog (/properties):
 * Photo -> Title & Address -> Single Horizontal Spec Row -> Divider -> Price + quiet actions.
 */
export function PublicRoomCard({ item }: PublicRoomCardProps) {
  const { room } = item;
  const roomLabel = formatRoomLabel(room.room_number);

  return (
    <article className="public-card group flex flex-col overflow-hidden rounded-2xl border border-edge bg-card shadow-card transition-colors duration-200 min-w-0">
      {/* 1. Clean 4:3 Photo */}
      <Link
        to={`/rooms/${room.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-inset focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        {item.previewPhotoUrl ? (
          <img
            src={item.previewPhotoUrl}
            alt={`${roomLabel} at ${item.propertyName}`}
            loading="lazy"
            className="public-card-img h-full w-full object-cover transition-transform duration-300 ease-out"
          />
        ) : (
          <ListingMediaPlaceholder
            kind="room"
            label={roomLabel}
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
              {roomLabel} &middot; {item.propertyName}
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

        {/* 4. Hairline Divider + Price & Quiet Actions */}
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
              aria-label={`View ${roomLabel} details`}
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
