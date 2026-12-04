import { Info } from "lucide-react";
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
    <Card className="p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
            Move-In Cost Breakdown
          </h2>
          <p className="text-xs text-muted mt-0.5">
            Payable only after the landlord approves your application
          </p>
        </div>

        <span className="inline-flex items-center rounded-full border border-success-border bg-success-bg px-2.5 py-0.5 text-xs font-semibold text-success-fg shrink-0 tabular-nums">
          ₱0 due today
        </span>
      </div>

      {/* Only items that sum into the initial move-in total appear inside this breakdown */}
      <div className="divide-y divide-edge overflow-hidden rounded-lg border border-edge bg-inset">
        {hasBreakdown ? (
          <>
            {advanceMonths > 0 && (
              <div className="flex items-center justify-between gap-4 px-3.5 py-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-fg">
                    Advance Rent ({advanceMonths} {advanceMonths === 1 ? "month" : "months"})
                  </p>
                  <p className="text-xs text-muted">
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
              <div className="flex items-center justify-between gap-4 px-3.5 py-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-fg">
                    Security Deposit ({depositMonths} {depositMonths === 1 ? "month" : "months"})
                  </p>
                  <p className="text-xs text-muted">Refundable at end of lease, subject to inspection</p>
                </div>
                <span className="text-sm font-semibold text-fg tabular-nums shrink-0">
                  {formatCompactCurrency(depositTotal)}
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center justify-between gap-4 px-3.5 py-3">
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-fg">1st Month Rent</p>
              <p className="text-xs text-muted">Initial monthly rental payment</p>
            </div>
            <span className="text-sm font-semibold text-fg tabular-nums shrink-0">
              {formatCompactCurrency(rent)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 bg-card px-3.5 py-3.5">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-fg">Total Due at Move-In</p>
            <p className="text-xs text-muted">One-time move-in settlement</p>
          </div>
          <span className="text-base font-bold text-fg tabular-nums shrink-0">
            {formatCompactCurrency(moveInTotal)}
          </span>
        </div>
      </div>

      {/* Ongoing rent + utilities clearly separated from the move-in sum */}
      <div className="flex items-start gap-2.5 rounded-lg border border-edge/80 bg-inset/60 px-3.5 py-2.5 text-xs text-fg-soft leading-relaxed">
        <Info className="h-4 w-4 shrink-0 text-muted mt-0.5" />
        <p>
          <strong className="font-semibold text-fg">
            Ongoing monthly rent: {formatCompactCurrency(rent)}/mo.
          </strong>{" "}
          Electricity and water are billed monthly based on actual sub-meter readings once your
          lease starts.
        </p>
      </div>
    </Card>
  );
}
