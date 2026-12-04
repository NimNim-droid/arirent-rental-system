import { Building2, DoorOpen } from "lucide-react";
import { cn } from "@/lib/cn";

interface ListingMediaPlaceholderProps {
  label?: string;
  kind?: "property" | "room";
  className?: string;
}

/**
 * Quiet architectural blueprint placeholder rendered when a building or unit
 * has no uploaded photos yet. Avoids stock imagery so listings stay truthful.
 */
export function ListingMediaPlaceholder({
  label,
  kind = "property",
  className,
}: ListingMediaPlaceholderProps) {
  const Icon = kind === "room" ? DoorOpen : Building2;

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden bg-inset text-muted select-none",
        className
      )}
    >
      <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
        <Icon className="h-6 w-6 stroke-[1.5] text-faint" />
        <span className="text-xs font-normal text-muted">
          {label || (kind === "room" ? "Unit photo pending" : "Building photo pending")}
        </span>
      </div>
    </div>
  );
}
