import { Link } from "react-router";
import { ArrowRight, Calendar } from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/button";
import { formatCompactCurrency } from "@/lib/formatters";

interface MobileListingActionBarProps {
  priceLabel: string;
  priceAmount: number | null | undefined;
  /** Optional pre-formatted price or range (e.g. "₱2,000–₱3,000") */
  priceDisplay?: string | null;
  onScheduleVisit: () => void;
  visitLabel?: string;
  applyHref?: string | null;
  applyLabel?: string;
  /** Controls which CTA receives filled primary emphasis ("visit" by default; "apply" once visit requested) */
  primaryAction?: "visit" | "apply";
}

/**
 * Sticky thumb-reachable bottom bar for phone visitors inspecting a property or room page.
 */
export function MobileListingActionBar({
  priceLabel,
  priceAmount,
  priceDisplay = null,
  onScheduleVisit,
  visitLabel = "Book Visit",
  applyHref = null,
  applyLabel = "Apply",
  primaryAction = "visit",
}: MobileListingActionBarProps) {
  const formattedPrice =
    priceDisplay ?? (priceAmount != null ? formatCompactCurrency(priceAmount) : null);

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-edge bg-card/95 backdrop-blur-md px-3.5 sm:px-4 pt-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 10px)" }}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-2.5">
        {formattedPrice ? (
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted truncate">{priceLabel}</p>
            <p className="text-[17px] font-semibold text-fg tabular-nums leading-tight truncate">
              {formattedPrice}
              <span className="text-xs font-normal text-muted">/mo</span>
            </p>
          </div>
        ) : (
          <div className="min-w-0">
            <p className="text-xs font-semibold text-fg truncate">Interested?</p>
            <p className="text-xs text-muted truncate">Book an inspection</p>
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {applyHref ? (
            primaryAction === "apply" ? (
              <>
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={onScheduleVisit}
                  className="h-11 rounded-xl px-3 text-[13px] font-semibold text-fg"
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>Visit</span>
                </Button>

                <Link
                  to={applyHref}
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                    className: "h-11 rounded-xl px-4 text-[13px] font-semibold",
                  })}
                >
                  <span>{applyLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={applyHref}
                  className={buttonStyles({
                    variant: "secondary",
                    size: "md",
                    className: "h-11 rounded-xl px-3.5 text-[13px] font-semibold text-fg",
                  })}
                >
                  <span>{applyLabel}</span>
                </Link>

                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={onScheduleVisit}
                  className="h-11 rounded-xl px-4 text-[13px] font-semibold"
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>{visitLabel}</span>
                </Button>
              </>
            )
          ) : (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={onScheduleVisit}
              className="h-11 rounded-xl px-4 text-[13px] font-semibold"
            >
              <Calendar className="h-4 w-4 shrink-0" />
              <span>{visitLabel}</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
