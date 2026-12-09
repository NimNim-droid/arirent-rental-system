import { Check, ScrollText } from "lucide-react";
import { Card } from "@/components/ui/card";

interface UnitOverviewCardProps {
  unitLabel: string;
  description?: string | null;
  roomAmenities: string[];
  propertyAmenities: string[];
  houseRules?: string | null;
}

/**
 * Displays landlord-authored unit details, inclusions, shared facilities, and house rules.
 * Renders nothing when no details are configured rather than injecting placeholder copy.
 */
export function UnitOverviewCard({
  unitLabel,
  description,
  roomAmenities,
  propertyAmenities,
  houseRules,
}: UnitOverviewCardProps) {
  const trimmedDescription = description?.trim() ?? "";
  const trimmedRules = houseRules?.trim() ?? "";
  const hasRoomAmenities = roomAmenities.length > 0;
  const hasPropertyAmenities = propertyAmenities.length > 0;

  if (!trimmedDescription && !hasRoomAmenities && !hasPropertyAmenities && !trimmedRules) {
    return null;
  }

  return (
    <Card className="p-5 sm:p-6 divide-y divide-edge">
      {trimmedDescription && (
        <div className="pb-4 first:pt-0 last:pb-0 space-y-1.5">
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
            About {unitLabel}
          </h2>
          <p className="text-sm text-fg-soft leading-relaxed whitespace-pre-line">
            {trimmedDescription}
          </p>
        </div>
      )}

      {hasRoomAmenities && (
        <div className="py-4 first:pt-0 last:pb-0 space-y-2.5">
          <h3 className="text-xs font-semibold text-muted">Unit inclusions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {roomAmenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2 text-[13px] text-fg-soft">
                <Check className="h-3.5 w-3.5 text-fg-soft shrink-0" aria-hidden="true" />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {hasPropertyAmenities && (
        <div className="py-4 first:pt-0 last:pb-0 space-y-2.5">
          <h3 className="text-xs font-semibold text-muted">Shared facilities</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {propertyAmenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2 text-[13px] text-fg-soft">
                <Check className="h-3.5 w-3.5 text-muted shrink-0" aria-hidden="true" />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {trimmedRules && (
        <div className="pt-4 first:pt-0 space-y-2">
          <div className="flex items-center gap-2">
            <ScrollText className="h-4 w-4 text-muted shrink-0" aria-hidden="true" />
            <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">House Rules</h3>
          </div>
          <p className="text-sm text-fg-soft leading-relaxed whitespace-pre-line">
            {trimmedRules}
          </p>
        </div>
      )}
    </Card>
  );
}
