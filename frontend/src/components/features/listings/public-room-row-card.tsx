import { Link } from "react-router";
import { ChevronRight, DoorOpen } from "lucide-react";
import { formatCompactCurrency } from "@/lib/formatters";
import { formatRoomLabel, type FeaturedPublicRoom } from "./listing-helpers";

interface PublicRoomRowCardProps {
  item: FeaturedPublicRoom;
}

/**
 * Compact horizontal room row card for fast scanning on phones.
 * Uses concentric corners (18px card / 8px inset / 10px thumbnail) and quiet disclosure cue.
 */
export function PublicRoomRowCard({ item }: PublicRoomRowCardProps) {
  const { room } = item;
  const roomLabel = formatRoomLabel(room.room_number);
  const title = `${roomLabel} · ${item.propertyName}`;

  const specs = [
    `${room.capacity} ${room.capacity === 1 ? "person" : "people"}`,
    room.floor_area != null ? `${room.floor_area} sqm` : null,
    item.propertyCity,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      to={`/rooms/${room.id}`}
      className="flex items-center gap-3 rounded-2xl border border-edge bg-card p-2 pr-3 shadow-soft transition-[transform,border-color] duration-150 hover:border-edge-strong active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {/* Concentric Square Thumbnail */}
      <div className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-lg bg-inset ring-1 ring-inset ring-black/8 dark:ring-white/10">
        {item.previewPhotoUrl ? (
          <img
            src={item.previewPhotoUrl}
            alt={`${roomLabel} at ${item.propertyName}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-faint">
            <DoorOpen className="h-5 w-5 stroke-[1.5]" />
          </div>
        )}
      </div>

      {/* Room Summary */}
      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-1">
        <div className="min-w-0 space-y-0.5">
          <p
            title={title}
            className="truncate text-[15px] font-semibold tracking-[-0.01em] text-fg"
          >
            {roomLabel} &middot; {item.propertyName}
          </p>
          <p title={specs} className="truncate text-xs text-muted tabular-nums">
            {specs}
          </p>
        </div>

        <p className="pt-1.5 text-[15px] font-bold tracking-[-0.01em] text-fg tabular-nums leading-tight">
          {formatCompactCurrency(room.rent)}
          <span className="text-xs font-normal text-muted">/mo</span>
        </p>
      </div>

      <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-faint" />
    </Link>
  );
}
