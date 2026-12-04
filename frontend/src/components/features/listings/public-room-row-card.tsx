import { Link } from "react-router";
import { ArrowRight, DoorOpen, MapPin, Maximize2, Users } from "lucide-react";
import { formatCurrency } from "@/lib/formatters";
import type { FeaturedPublicRoom } from "./listing-helpers";

interface PublicRoomRowCardProps {
  item: FeaturedPublicRoom;
}

/**
 * Clean horizontal room row card for scanning open rooms quickly on phones.
 */
export function PublicRoomRowCard({ item }: PublicRoomRowCardProps) {
  const { room } = item;

  return (
    <Link
      to={`/rooms/${room.id}`}
      className="flex items-stretch gap-3.5 rounded-2xl border border-edge bg-card p-3 shadow-card transition-colors duration-150 hover:border-edge-strong active:scale-[0.99]"
    >
      {/* Square Thumbnail */}
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-inset ring-1 ring-inset ring-black/8 dark:ring-white/10">
        {item.previewPhotoUrl ? (
          <img
            src={item.previewPhotoUrl}
            alt={`Room ${room.room_number} at ${item.propertyName}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-faint">
            <DoorOpen className="h-5 w-5 stroke-[1.5]" />
            <span className="text-[11px] font-medium text-muted">Room {room.room_number}</span>
          </div>
        )}

        <span className="absolute left-1.5 bottom-1.5 rounded-full bg-card/95 px-2 py-0.5 text-[10px] font-semibold text-success-fg shadow-soft backdrop-blur-sm">
          Available
        </span>
      </div>

      {/* Room Summary */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold tracking-[-0.01em] text-fg">
            Room {room.room_number} &middot; {item.propertyName}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted min-w-0">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-faint" />
            <span className="truncate">
              {item.propertyAddress}, {item.propertyCity}
            </span>
          </p>
        </div>

        <div className="flex items-end justify-between gap-2 pt-2">
          <div className="min-w-0">
            <p className="text-[15px] font-bold text-fg tabular-nums leading-tight">
              {formatCurrency(room.rent)}
              <span className="text-xs font-normal text-muted"> /mo</span>
            </p>
            <div className="mt-0.5 flex items-center gap-2.5 text-xs text-muted tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-faint" />
                {room.capacity} {room.capacity === 1 ? "person" : "people"}
              </span>
              {room.floor_area != null && (
                <span className="inline-flex items-center gap-1">
                  <Maximize2 className="h-3.5 w-3.5 text-faint" />
                  {room.floor_area} sqm
                </span>
              )}
            </div>
          </div>

          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-inset text-fg">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
