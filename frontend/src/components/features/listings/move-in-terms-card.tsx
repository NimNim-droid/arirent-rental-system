import { Card } from "@/components/ui/card";
import { formatCompactCurrency } from "@/lib/formatters";

interface MoveInTermsCardProps {
  rent: number;
  advanceMonths: number;
  depositMonths: number;
  moveInTotal: number;
}

export function MoveInTermsCard({
  rent,
  advanceMonths,
  depositMonths,
  moveInTotal,
}: MoveInTermsCardProps) {
  const advanceTotal = rent * advanceMonths;
  const depositTotal = rent * depositMonths;
  const hasBreakdown = advanceMonths > 0 || depositMonths > 0;

  return (
    <Card className="p-5 sm:p-6">
      <div>
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
          Move-In Cost Breakdown
        </h2>
        <p className="text-xs text-muted mt-0.5">
          <span className="font-medium text-fg-soft tabular-nums">₱0 due today</span>
          {" · "}Payable only after the landlord approves your application
        </p>
      </div>

      {/* Flat hairline rows—avoids nested box-inside-box clutter on mobile */}
      <div className="mt-4 divide-y divide-edge border-t border-edge">
        {hasBreakdown ? (
          <>
            {advanceMonths > 0 && (
              <div className="flex items-start justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-fg">
                    Advance Rent ({advanceMonths} {advanceMonths === 1 ? "month" : "months"})
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {advanceMonths === 1
                      ? "Covers your 1st month of stay"
                      : `Covers your first ${advanceMonths} months of stay`}
                  </p>
                </div>
                <span className="text-sm font-semibold text-fg tabular-nums shrink-0">
                  {formatCompactCurrency(advanceTotal)}
                </span>
              </div>
            )}

            {depositMonths > 0 && (
              <div className="flex items-start justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-fg">
                    Security Deposit ({depositMonths} {depositMonths === 1 ? "month" : "months"})
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    Refundable at end of lease, subject to inspection
                  </p>
                </div>
                <span className="text-sm font-semibold text-fg tabular-nums shrink-0">
                  {formatCompactCurrency(depositTotal)}
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-start justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-fg">1st Month Rent</p>
              <p className="text-xs text-muted mt-0.5">Initial monthly rental payment</p>
            </div>
            <span className="text-sm font-semibold text-fg tabular-nums shrink-0">
              {formatCompactCurrency(rent)}
            </span>
          </div>
        )}

        <div className="flex items-baseline justify-between gap-4 pt-3.5 pb-1">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-fg">Total Due at Move-In</p>
            <p className="text-xs text-muted mt-0.5">One-time move-in settlement</p>
          </div>
          <span className="text-base font-bold text-fg tabular-nums shrink-0">
            {formatCompactCurrency(moveInTotal)}
          </span>
        </div>
      </div>

      <p className="mt-4 border-t border-edge pt-3 text-xs text-muted leading-relaxed">
        Ongoing rent is{" "}
        <span className="font-medium text-fg-soft tabular-nums">
          {formatCompactCurrency(rent)}/mo
        </span>
        . Electricity and water are billed monthly based on actual sub-meter readings.
      </p>
    </Card>
  );
}
