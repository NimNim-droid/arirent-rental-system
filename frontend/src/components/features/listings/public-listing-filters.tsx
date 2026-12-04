import type { FormEvent } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  OCCUPANCY_OPTIONS,
  RENT_BUDGET_OPTIONS,
  type ListingQuickMode,
} from "./listing-helpers";

const QUICK_TABS: Array<{
  id: ListingQuickMode;
  label: string;
}> = [
  { id: "all", label: "All properties" },
  { id: "vacant", label: "Available rooms" },
  { id: "solo", label: "1 person" },
  { id: "shared", label: "2+ people" },
];

interface PublicListingFiltersProps {
  quickMode?: ListingQuickMode;
  onQuickModeChange?: (mode: ListingQuickMode) => void;
  searchInput: string;
  onSearchChange: (value: string) => void;
  city: string;
  onCityChange: (value: string) => void;
  cities: string[];
  maxRent: string;
  onMaxRentChange: (value: string) => void;
  capacity: string;
  onCapacityChange: (value: string) => void;
  hasActiveFilters: boolean;
  resultCount: number;
  onClearFilters: () => void;
  onSubmitSearch?: () => void;
  floating?: boolean;
}

/**
 * Clean white horizontal search bar with crisp dividers and AriRent navy Search CTA.
 * Embeds cleanly inside the full-bleed hero on / (floating={true}) or sits inline on /properties.
 */
export function PublicListingFilters({
  quickMode,
  onQuickModeChange,
  searchInput,
  onSearchChange,
  city,
  onCityChange,
  cities,
  maxRent,
  onMaxRentChange,
  capacity,
  onCapacityChange,
  hasActiveFilters,
  resultCount,
  onClearFilters,
  onSubmitSearch,
  floating = true,
}: PublicListingFiltersProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitSearch?.();
  };

  const showTabs = Boolean(quickMode && onQuickModeChange);

  return (
    <div className={cn("relative z-20", floating && "mx-auto max-w-4xl")}>
      {/* Optional quick-mode row for /properties catalog */}
      {showTabs && (
        <div
          role="group"
          aria-label="Filter listings by unit availability"
          className="mb-3 inline-flex max-w-full items-center gap-1.5 overflow-x-auto no-scrollbar"
        >
          {QUICK_TABS.map((tab) => {
            const active = quickMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => onQuickModeChange?.(tab.id)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active
                    ? "bg-accent text-white"
                    : "border border-edge bg-card text-fg-soft hover:border-edge-strong hover:text-fg"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Clean White Search Pill Card */}
      <form
        onSubmit={handleSubmit}
        className={cn(
          "rounded-2xl border border-edge bg-card text-fg p-2",
          floating ? "shadow-pop" : "shadow-soft"
        )}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.65fr_1fr_1fr_1fr_auto] items-center lg:divide-x lg:divide-edge">
          {/* Location / Building query */}
          <div className="px-4 py-2">
            <label
              htmlFor="listingSearch"
              className="block text-xs font-semibold text-muted leading-tight"
            >
              Location
            </label>
            <input
              id="listingSearch"
              type="text"
              placeholder="Building, street, or city"
              value={searchInput}
              onChange={(e) => onSearchChange(e.target.value)}
              className="mt-1 w-full bg-transparent text-sm font-medium text-fg placeholder:font-normal placeholder:text-faint focus:outline-none"
            />
          </div>

          {/* City select */}
          <div className="px-4 py-2">
            <label
              htmlFor="listingCity"
              className="block text-xs font-semibold text-muted leading-tight"
            >
              City
            </label>
            <select
              id="listingCity"
              value={city}
              onChange={(e) => onCityChange(e.target.value)}
              className="mt-1 w-full bg-transparent pr-6 text-sm font-medium text-fg focus:outline-none cursor-pointer select-chevron"
            >
              <option value="all">All locations</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Monthly Budget */}
          <div className="px-4 py-2">
            <label
              htmlFor="listingBudget"
              className="block text-xs font-semibold text-muted leading-tight"
            >
              Budget
            </label>
            <select
              id="listingBudget"
              value={maxRent}
              onChange={(e) => onMaxRentChange(e.target.value)}
              className="mt-1 w-full bg-transparent pr-6 text-sm font-medium text-fg focus:outline-none cursor-pointer select-chevron"
            >
              {RENT_BUDGET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Capacity */}
          <div className="px-4 py-2">
            <label
              htmlFor="listingCapacity"
              className="block text-xs font-semibold text-muted leading-tight"
            >
              Occupants
            </label>
            <select
              id="listingCapacity"
              value={capacity}
              onChange={(e) => onCapacityChange(e.target.value)}
              className="mt-1 w-full bg-transparent pr-6 text-sm font-medium text-fg focus:outline-none cursor-pointer select-chevron"
            >
              {OCCUPANCY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Search CTA (outer radius 18px - 8px padding = 10px inner rounded-xl) */}
          <div className="p-1 lg:pl-3 lg:pr-1">
            <Button
              type="submit"
              size="lg"
              className="h-11 w-full lg:w-auto rounded-xl px-6 text-sm font-semibold active:scale-[0.97] transition-transform duration-150"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </Button>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mx-2 mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-edge px-2 pt-2.5 pb-1 text-xs">
            <span className="text-muted">
              Showing <strong className="font-semibold text-fg tabular-nums">{resultCount}</strong>{" "}
              matching {resultCount === 1 ? "property" : "properties"}
            </span>
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 font-semibold text-fg hover:text-accent cursor-pointer transition-colors duration-150"
            >
              <X className="h-3.5 w-3.5" />
              Reset filters
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
