import { formatCurrency } from "@/lib/formatters";
import type { PublicListingTotals } from "./listing-helpers";

interface PublicStatsStripProps {
  totals: PublicListingTotals;
  loading: boolean;
  lowestRent?: number | null;
}

/**
 * Clean, quiet live availability strip separated by horizontal hairline rules.
 */
export function PublicStatsStrip({ totals, loading, lowestRent = null }: PublicStatsStripProps) {
  if (!loading && totals.totalBuildings === 0) return null;

  const items = [
    {
      value: loading ? "—" : String(totals.totalBuildings),
      label: totals.totalBuildings === 1 ? "Managed building" : "Managed buildings",
    },
    {
      value: loading ? "—" : String(totals.totalVacant),
      label: totals.totalVacant === 1 ? "Room open now" : "Rooms open now",
    },
    {
      value: loading || lowestRent == null ? "—" : formatCurrency(lowestRent),
      label: "Lowest monthly rent",
    },
  ];

  return (
    <section aria-label="Availability at a glance" className="border-y border-edge py-8 sm:py-10">
      <dl className="grid grid-cols-3 gap-4 sm:gap-10">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse gap-1 min-w-0">
            <dt className="text-xs sm:text-sm text-muted">{item.label}</dt>
            <dd className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] leading-none tabular-nums text-fg truncate">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
