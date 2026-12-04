import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ListingMediaPlaceholder } from "@/components/features/listings";
import { formatCompactCurrency } from "@/lib/formatters";
import type { PublicRoom } from "@/lib/types";

interface SelectedRoomBannerProps {
  room: PublicRoom | null;
  loading: boolean;
}

export function SelectedRoomBanner({ room, loading }: SelectedRoomBannerProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-edge bg-inset/60 p-4 space-y-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  if (!room) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-y border-edge py-3.5 text-xs sm:text-sm">
        <div className="min-w-0">
          <p className="font-medium text-fg">Haven&apos;t inspected a room yet?</p>
          <p className="text-fg-soft mt-0.5 text-xs sm:text-[13px]">
            Check photos, monthly rent, and book an in-person viewing first.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-1 self-start sm:self-center text-xs sm:text-sm font-medium text-fg underline decoration-edge-strong underline-offset-4 hover:decoration-fg transition-colors duration-150"
        >
          <span>Browse rooms</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3.5 rounded-xl border border-edge bg-card p-3.5">
      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-inset ring-1 ring-inset ring-black/10 dark:ring-white/10">
        {room.cover_photo_url ? (
          <img
            src={room.cover_photo_url}
            alt={`Room ${room.room_number}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <ListingMediaPlaceholder kind="room" label="Room" className="h-full w-full" />
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-fg truncate">
            Room {room.room_number} &middot; {room.property?.name}
          </span>
          <Badge variant={room.is_available ? "success" : "warning"}>
            {room.is_available ? "Available" : room.status}
          </Badge>
        </div>
        {room.property && (
          <p className="text-xs text-muted truncate">
            {room.property.address}, {room.property.city}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs">
          <span className="font-semibold text-fg tabular-nums">
            {formatCompactCurrency(room.rent)}/mo{" "}
            <span className="font-normal text-muted">
              &middot; ₱0 due today ({formatCompactCurrency(room.move_in_total)} at move-in)
            </span>
          </span>
          <Link
            to={`/rooms/${room.id}`}
            className="font-medium text-fg underline decoration-edge-strong underline-offset-4 hover:decoration-fg"
          >
            Back to room
          </Link>
        </div>
      </div>
    </div>
  );
}
