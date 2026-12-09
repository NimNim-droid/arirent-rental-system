import { Maximize2, Users, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

interface UnitSpecsStripProps {
  capacity: number;
  floorArea?: number | null;
}

/**
 * Compact key-specs strip for a public unit listing.
 * Only renders floor area when explicitly configured—never fabricates a default unit type.
 */
export function UnitSpecsStrip({ capacity, floorArea }: UnitSpecsStripProps) {
  const hasFloorArea = floorArea != null;

  return (
    <Card
      className={`grid ${hasFloorArea ? "grid-cols-3" : "grid-cols-2"} divide-x divide-edge py-3.5 px-1`}
    >
      <div className="flex flex-col items-center text-center px-2">
        <Users className="h-4 w-4 text-muted" aria-hidden="true" />
        <p className="mt-1.5 text-[13px] sm:text-sm font-semibold text-fg tabular-nums">
          Max {capacity} {capacity === 1 ? "person" : "people"}
        </p>
        <p className="text-xs text-muted">Occupancy</p>
      </div>

      {hasFloorArea && (
        <div className="flex flex-col items-center text-center px-2">
          <Maximize2 className="h-4 w-4 text-muted" aria-hidden="true" />
          <p className="mt-1.5 text-[13px] sm:text-sm font-semibold text-fg tabular-nums">
            {floorArea} sqm
          </p>
          <p className="text-xs text-muted">Floor area</p>
        </div>
      )}

      <div className="flex flex-col items-center text-center px-2">
        <Zap className="h-4 w-4 text-muted" aria-hidden="true" />
        <p className="mt-1.5 text-[13px] sm:text-sm font-semibold text-fg">Sub-metered</p>
        <p className="text-xs text-muted">Utilities</p>
      </div>
    </Card>
  );
}
