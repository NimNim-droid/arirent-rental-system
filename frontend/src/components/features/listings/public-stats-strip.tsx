import { formatCompactCurrency } from "@/lib/formatters";
import type { PublicListingTotals } from "./listing-helpers";

interface PublicStatsStripProps {
  totals: PublicListingTotals;
  loading: boolean;
  lowestRent?: number | null;
}

/**
 * Clean, quiet live availability strip separated by horizontal hairline rules.
 * `justify-end` inside `flex-col-reverse` pins all numbers to a shared top baseline.
 */
export function PublicStatsStrip({ totals, loading, lowestRent = null }: PublicStatsStripProps) {
  if (!loading && totals.totalBuildings === 0) return null;

  const items = [
    {
      value: loading ? "—" : String(totals.totalBuildings),
      label: totals.totalBuildings === 1 ? "Building" : "Buildings",
    },
    {
      value: loading ? "—" : String(totals.totalVacant),
      label: totals.totalVacant === 1 ? "Open room" : "Open rooms",
    },
    {
      value: loading || lowestRent == null ? "—" : formatCompactCurrency(lowestRent),
      label: "Lowest rent",
    },
  ];

  return (
    <section aria-label="Availability at a glance" className="border-y border-edge py-6 sm:py-10">
      <dl className="grid grid-cols-3 gap-4 sm:gap-10">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end gap-1.5 min-w-0">
            <dt className="text-xs sm:text-sm text-muted leading-snug">{item.label}</dt>
            <dd
              title={item.value}
              className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.025em] leading-none tabular-nums text-fg truncate"
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
