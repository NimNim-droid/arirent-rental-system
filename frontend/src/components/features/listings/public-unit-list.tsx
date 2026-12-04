import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Calendar, ChevronRight, DoorOpen, Maximize2, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import { ListingMediaPlaceholder } from "./listing-media-placeholder";
import { formatRoomLabel } from "./listing-helpers";
import { formatCompactCurrency } from "@/lib/formatters";
import type { PublicRoom } from "@/lib/types";

const INITIAL_VISIBLE_ROOMS = 6;
const VISIBLE_ROOMS_STEP = 8;

interface PublicUnitListProps {
  propertyName: string;
  allRoomsCount: number;
  vacantCount: number;
  displayedRooms: PublicRoom[];
  unitFilter: "available" | "all";
  onUnitFilterChange: (filter: "available" | "all") => void;
  onScheduleVisit: (room: PublicRoom) => void;
}

function renderRoomStatusBadge(room: PublicRoom) {
  if (room.is_available) {
    return (
      <Badge variant="success" className="rounded-full px-2 py-0.5 text-[11px] shrink-0">
        Available
      </Badge>
    );
  }
  if (room.status === "reserved") {
    return (
      <Badge variant="warning" className="rounded-full px-2 py-0.5 text-[11px] shrink-0">
        Reserved
      </Badge>
    );
  }
  return (
    <Badge variant="neutral" className="rounded-full px-2 py-0.5 text-[11px] shrink-0">
      Occupied
    </Badge>
  );
}

export function PublicUnitList({
  propertyName,
  allRoomsCount,
  vacantCount,
  displayedRooms,
  unitFilter,
  onUnitFilterChange,
  onScheduleVisit,
}: PublicUnitListProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_ROOMS);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_ROOMS);
  }, [propertyName, unitFilter]);

  const visibleRooms = displayedRooms.slice(0, visibleCount);
  const remainingCount = Math.max(0, displayedRooms.length - visibleRooms.length);
  const hasMixedStatuses = displayedRooms.some((r) => !r.is_available);

  return (
    <section id="units" className="space-y-3 sm:space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base sm:text-lg font-semibold tracking-[-0.01em] text-fg">
          Units in {propertyName}
        </h2>

        {allRoomsCount > vacantCount && vacantCount > 0 && (
          <div className="inline-flex rounded-lg border border-edge bg-card p-0.5">
            <button
              type="button"
              onClick={() => onUnitFilterChange("available")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                unitFilter === "available" ? "bg-hover text-fg" : "text-muted hover:text-fg"
              }`}
            >
              Available ({vacantCount})
            </button>
            <button
              type="button"
              onClick={() => onUnitFilterChange("all")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                unitFilter === "all" ? "bg-hover text-fg" : "text-muted hover:text-fg"
              }`}
            >
              All ({allRoomsCount})
            </button>
          </div>
        )}
      </div>

      {/* Mobile: Compact Scannable Row List (< sm) */}
      <div className="sm:hidden overflow-hidden rounded-2xl border border-edge bg-card divide-y divide-edge">
        {visibleRooms.map((room) => {
          const roomLabel = formatRoomLabel(room.room_number);
          const showBadge = hasMixedStatuses || !room.is_available;
          const specs = [
            `${room.capacity} ${room.capacity === 1 ? "person" : "people"}`,
            room.floor_area != null ? `${room.floor_area} sqm` : null,
            `${room.advance_months} mo adv · ${room.deposit_months} mo dep`,
          ]
            .filter(Boolean)
            .join(" · ");

          return (
            <Link
              key={room.id}
              to={`/rooms/${room.id}`}
              style={{ contentVisibility: "auto", containIntrinsicSize: "auto 100px" }}
              className="flex items-center gap-3 p-2 pr-3 transition-colors duration-150 active:bg-hover/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            >
              <div className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-lg bg-inset ring-1 ring-inset ring-black/8 dark:ring-white/10">
                {room.cover_photo_url ? (
                  <img
                    src={room.cover_photo_url}
                    alt={roomLabel}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-faint">
                    <DoorOpen className="h-5 w-5 stroke-[1.5]" />
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-1">
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="truncate text-[15px] font-semibold tracking-[-0.01em] text-fg">
                      {roomLabel}
                    </span>
                    {showBadge && renderRoomStatusBadge(room)}
                  </div>
                  <p title={specs} className="truncate text-xs text-muted tabular-nums">
                    {specs}
                  </p>
                </div>

                <p className="pt-1 text-[15px] font-semibold tracking-[-0.01em] text-fg tabular-nums leading-tight">
                  {formatCompactCurrency(room.rent)}
                  <span className="text-xs font-normal text-muted">/mo</span>
                </p>
              </div>

              <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-faint" />
            </Link>
          );
        })}
      </div>

      {/* Tablet / Desktop: Clean Horizontal Cards (sm+) */}
      <div className="hidden sm:block space-y-3">
        {visibleRooms.map((room) => {
          const roomLabel = formatRoomLabel(room.room_number);
          const showBadge = hasMixedStatuses || !room.is_available;

          return (
            <div
              key={room.id}
              style={{ contentVisibility: "auto", containIntrinsicSize: "auto 164px" }}
              className="overflow-hidden rounded-xl border border-edge bg-card transition-colors duration-150 hover:border-edge-strong"
            >
              <div className="flex">
                <Link
                  to={`/rooms/${room.id}`}
                  className="w-44 shrink-0 overflow-hidden bg-inset border-r border-edge"
                >
                  {room.cover_photo_url ? (
                    <img
                      src={room.cover_photo_url}
                      alt={roomLabel}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ListingMediaPlaceholder
                      kind="room"
                      label={roomLabel}
                      className="h-full w-full min-h-[140px]"
                    />
                  )}
                </Link>

                <div className="flex flex-1 min-w-0 flex-col justify-between p-4 gap-3">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/rooms/${room.id}`}
                            className="text-base font-semibold text-fg hover:text-accent transition-colors truncate"
                          >
                            {roomLabel}
                          </Link>
                          {showBadge && renderRoomStatusBadge(room)}
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 shrink-0" />
                            Up to {room.capacity} {room.capacity === 1 ? "person" : "people"}
                          </span>
                          {room.floor_area != null && (
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                              {room.floor_area} sqm
                            </span>
                          )}
                          <span className="tabular-nums">
                            {room.advance_months} mo advance &middot; {room.deposit_months} mo
                            deposit
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-base font-semibold text-fg tabular-nums">
                          {formatCompactCurrency(room.rent)}
                        </p>
                        <p className="text-xs text-muted">per month</p>
                      </div>
                    </div>

                    {room.description && (
                      <p className="text-xs text-fg-soft leading-relaxed line-clamp-2">
                        {room.description}
                      </p>
                    )}

                    {room.amenities.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {room.amenities.slice(0, 5).map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-edge bg-inset px-2 py-0.5 text-[11px] text-fg-soft"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <Link
                      to={`/rooms/${room.id}`}
                      className={buttonStyles({
                        variant: "secondary",
                        size: "sm",
                        className: "h-9 px-3 text-fg font-medium",
                      })}
                    >
                      Room Details
                    </Link>

                    {room.is_available && (
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => onScheduleVisit(room)}
                        className="h-9 px-3.5 font-semibold"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Book Visit</span>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {remainingCount > 0 && (
        <Button
          type="button"
          variant="secondary"
          onClick={() => setVisibleCount((prev) => prev + VISIBLE_ROOMS_STEP)}
          className="h-11 sm:h-10 w-full rounded-xl font-medium text-fg"
        >
          {remainingCount <= VISIBLE_ROOMS_STEP
            ? `Show ${remainingCount} more ${remainingCount === 1 ? "room" : "rooms"}`
            : `Show ${VISIBLE_ROOMS_STEP} more rooms (${remainingCount} remaining)`}
        </Button>
      )}
    </section>
  );
}
