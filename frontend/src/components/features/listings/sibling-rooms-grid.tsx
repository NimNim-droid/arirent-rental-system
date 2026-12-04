import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatCompactCurrency } from "@/lib/formatters";
import { formatRoomLabel } from "./listing-helpers";
import type { PublicSiblingRoom } from "@/lib/types";

interface SiblingRoomsGridProps {
  buildingId: string;
  buildingName: string;
  rooms: PublicSiblingRoom[];
}

export function SiblingRoomsGrid({
  buildingId,
  buildingName,
  rooms,
}: SiblingRoomsGridProps) {
  if (rooms.length === 0) return null;

  return (
    <div className="space-y-3 pt-1">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
          Other Available Rooms in {buildingName}
        </h2>
        <Link
          to={`/properties/${buildingId}`}
          className="text-xs font-semibold text-accent hover:text-accent-strong shrink-0"
        >
          View building &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {rooms.slice(0, 4).map((sibling) => (
          <Link key={sibling.id} to={`/rooms/${sibling.id}`} className="block group">
            <Card className="p-3.5 min-h-[64px] flex items-center justify-between gap-3 hover:border-edge-strong transition-colors active:scale-[0.99]">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-fg truncate">
                  {formatRoomLabel(sibling.room_number)}
                </p>
                <p className="text-xs text-muted truncate">
                  Max {sibling.capacity} {sibling.capacity === 1 ? "person" : "people"}
                  {sibling.floor_area != null ? ` · ${sibling.floor_area} sqm` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm font-bold text-fg tabular-nums">
                  {formatCompactCurrency(sibling.rent)}
                  <span className="text-xs font-normal text-muted">/mo</span>
                </span>
                <ArrowRight className="h-4 w-4 text-muted group-hover:text-fg transition-colors" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
