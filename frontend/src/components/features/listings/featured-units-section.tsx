import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { PublicRoomCard } from "./public-room-card";
import type { FeaturedPublicRoom } from "./listing-helpers";

interface FeaturedUnitsSectionProps {
  rooms: FeaturedPublicRoom[];
  loading: boolean;
}

/**
 * Clean 3-column room grid on the landing page using the shared PublicRoomCard.
 */
export function FeaturedUnitsSection({ rooms, loading }: FeaturedUnitsSectionProps) {
  if (loading || rooms.length === 0) return null;

  return (
    <section id="featured-units" aria-label="Available rooms" className="scroll-mt-24 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-fg">
            Available rooms
          </h2>
          <p className="text-sm sm:text-[15px] text-fg-soft">
            Compare monthly rent, room size, and advance and deposit terms before visiting.
          </p>
        </div>

        <Link
          to="/properties?mode=vacant&tab=rooms"
          className="group inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-edge bg-card px-4 py-2 text-xs sm:text-sm font-semibold text-fg hover:border-edge-strong hover:bg-hover active:scale-[0.97] transition-colors duration-150"
        >
          <span>View all available rooms</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((item) => (
          <PublicRoomCard key={item.room.id} item={item} />
        ))}
      </div>
    </section>
  );
}
