import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import {
  Building2,
  DoorOpen,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import {
  OCCUPANCY_OPTIONS,
  PublicFilterSheet,
  PublicListingFilters,
  PublicPropertyCard,
  PublicPropertyRowCard,
  PublicRoomCard,
  PublicRoomRowCard,
  RENT_BUDGET_OPTIONS,
  ScheduleVisitModal,
  parseCatalogTabParam,
  usePublicListings,
  type ListingQuickMode,
  type PublicCatalogTab,
} from "@/components/features/listings";

const QUICK_MODE_LABELS: Record<ListingQuickMode, string> = {
  all: "All properties",
  vacant: "Available rooms",
  solo: "1 person",
  shared: "2+ people",
};

export default function PublicPropertiesPage() {
  const [searchParams] = useSearchParams();
  const [catalogTab, setCatalogTab] = useState<PublicCatalogTab>(() =>
    parseCatalogTabParam(searchParams.get("tab"))
  );
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  useEffect(() => {
    setCatalogTab(parseCatalogTabParam(searchParams.get("tab")));
  }, [searchParams]);

  const {
    visibleListings,
    allVacantRooms,
    cities,
    loading,
    error,
    quickMode,
    setQuickMode,
    searchInput,
    setSearchInput,
    city,
    setCity,
    maxRent,
    setMaxRent,
    capacity,
    setCapacity,
    activeFilterCount,
    hasActiveFilters,
    clearFilters,
    fetchListings,
    visitProperty,
    setVisitProperty,
  } = usePublicListings({ syncFromUrl: true });

  // Active removable chips for mobile (only rendered when user actually picks filters)
  const activeChips: Array<{ id: string; label: string; onRemove: () => void }> = [];
  if (quickMode !== "all") {
    activeChips.push({
      id: "quickMode",
      label: QUICK_MODE_LABELS[quickMode],
      onRemove: () => setQuickMode("all"),
    });
  }
  if (city !== "all") {
    activeChips.push({
      id: "city",
      label: city,
      onRemove: () => setCity("all"),
    });
  }
  if (maxRent !== "all") {
    const budgetLabel = RENT_BUDGET_OPTIONS.find((o) => o.value === maxRent)?.label ?? maxRent;
    activeChips.push({
      id: "maxRent",
      label: budgetLabel,
      onRemove: () => setMaxRent("all"),
    });
  }
  if (capacity !== "all") {
    const capLabel = OCCUPANCY_OPTIONS.find((o) => o.value === capacity)?.label ?? capacity;
    activeChips.push({
      id: "capacity",
      label: capLabel,
      onRemove: () => setCapacity("all"),
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-4 pb-8 sm:py-8 space-y-5 lg:space-y-8">
      {/* ================= Mobile Clean 2-Row Controls (< lg) ================= */}
      <div className="lg:hidden space-y-3">
        {/* Row 1: Search (16px prevents iOS zoom) + Single Filter Button */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search building, street, or city"
              aria-label="Search properties"
              className="w-full h-11 rounded-xl border border-edge bg-card pl-10 pr-9 text-base sm:text-sm text-fg shadow-soft placeholder:text-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors duration-150"
            />
            {searchInput.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchInput("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full text-muted hover:bg-hover hover:text-fg cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            aria-label="Filter properties"
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-edge bg-card px-3.5 text-sm font-semibold text-fg shadow-soft hover:border-edge-strong hover:bg-hover active:scale-[0.97] transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <SlidersHorizontal className="h-4 w-4 text-fg-soft" />
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Row 2: Clean Underline Tabs (no heavy segmented box, no Reset clutter, no loading 0 flash) */}
        <div
          role="tablist"
          aria-label="Switch between buildings and available rooms"
          className="flex items-center gap-6 border-b border-edge"
        >
          <button
            type="button"
            role="tab"
            aria-selected={catalogTab === "buildings"}
            onClick={() => setCatalogTab("buildings")}
            className={cn(
              "relative inline-flex items-center gap-1.5 py-2.5 text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none",
              catalogTab === "buildings"
                ? "font-semibold text-fg"
                : "font-medium text-muted hover:text-fg-soft"
            )}
          >
            <span>Buildings</span>
            {!loading && (
              <span className="text-xs font-medium text-muted tabular-nums">
                {visibleListings.length}
              </span>
            )}
            {catalogTab === "buildings" && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-accent"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={catalogTab === "rooms"}
            onClick={() => setCatalogTab("rooms")}
            className={cn(
              "relative inline-flex items-center gap-1.5 py-2.5 text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none",
              catalogTab === "rooms"
                ? "font-semibold text-fg"
                : "font-medium text-muted hover:text-fg-soft"
            )}
          >
            <span>Available rooms</span>
            {!loading && (
              <span className="text-xs font-medium text-muted tabular-nums">
                {allVacantRooms.length}
              </span>
            )}
            {catalogTab === "rooms" && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-accent"
              />
            )}
          </button>
        </div>

        {/* Removable Active Filter Chips (only rendered when filters are active) */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {activeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={chip.onRemove}
                aria-label={`Remove ${chip.label} filter`}
                className="inline-flex items-center gap-1 rounded-full border border-edge bg-card px-3 py-1 text-xs font-medium text-fg-soft hover:border-edge-strong hover:text-fg active:scale-[0.97] transition-colors duration-150 cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="h-3 w-3 text-muted" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ================= Desktop Catalog Header & Filter Bar (>= lg) ================= */}
      <div className="hidden lg:block space-y-6">
        <div className="flex items-end justify-between gap-6 border-b border-edge pb-5">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-[-0.02em] text-fg">
              Browse properties &amp; rooms
            </h1>
            <p className="text-[15px] text-fg-soft">
              Compare managed buildings or browse available rooms ready for in-person viewing.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Switch between buildings and available rooms"
            className="flex items-center gap-6 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={catalogTab === "buildings"}
              onClick={() => setCatalogTab("buildings")}
              className={cn(
                "relative inline-flex items-center gap-1.5 pb-2 text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none",
                catalogTab === "buildings"
                  ? "font-semibold text-fg"
                  : "font-medium text-muted hover:text-fg-soft"
              )}
            >
              <span>Buildings</span>
              {!loading && (
                <span className="text-xs font-medium text-muted tabular-nums">
                  {visibleListings.length}
                </span>
              )}
              {catalogTab === "buildings" && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[21px] h-0.5 rounded-full bg-accent"
                />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={catalogTab === "rooms"}
              onClick={() => setCatalogTab("rooms")}
              className={cn(
                "relative inline-flex items-center gap-1.5 pb-2 text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none",
                catalogTab === "rooms"
                  ? "font-semibold text-fg"
                  : "font-medium text-muted hover:text-fg-soft"
              )}
            >
              <span>Available rooms</span>
              {!loading && (
                <span className="text-xs font-medium text-muted tabular-nums">
                  {allVacantRooms.length}
                </span>
              )}
              {catalogTab === "rooms" && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[21px] h-0.5 rounded-full bg-accent"
                />
              )}
            </button>
          </div>
        </div>

        <PublicListingFilters
          floating={false}
          searchInput={searchInput}
          onSearchChange={setSearchInput}
          city={city}
          onCityChange={setCity}
          cities={cities}
          maxRent={maxRent}
          onMaxRentChange={setMaxRent}
          capacity={capacity}
          onCapacityChange={setCapacity}
          hasActiveFilters={hasActiveFilters}
          resultCount={visibleListings.length}
          onClearFilters={clearFilters}
        />
      </div>

      {/* ================= Results List (Compact Rows on Phone, 3-Column Grid on Desktop) ================= */}
      {loading ? (
        <>
          <div className="lg:hidden space-y-3">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-[120px] w-full rounded-2xl" />
            ))}
          </div>
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="overflow-hidden rounded-2xl border border-edge bg-card">
                <Skeleton className="aspect-[4/3] w-full rounded-none border-0" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-9 w-full" />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : error ? (
        <div className="rounded-2xl border border-edge bg-card p-8 text-center space-y-3 shadow-card">
          <p className="text-sm font-medium text-danger-fg">{error}</p>
          <div>
            <Button variant="secondary" size="sm" onClick={fetchListings}>
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </Button>
          </div>
        </div>
      ) : catalogTab === "buildings" ? (
        visibleListings.length === 0 ? (
          <div className="rounded-2xl border border-edge bg-card shadow-card">
            <EmptyState
              icon={<Building2 className="h-4 w-4" />}
              title={
                hasActiveFilters
                  ? "No buildings match your filters"
                  : "All rooms are currently occupied"
              }
              description={
                hasActiveFilters
                  ? "Try clearing or adjusting your search, city, monthly budget, or occupant filters."
                  : "Buildings automatically reappear here as soon as a room becomes vacant."
              }
              action={
                hasActiveFilters ? (
                  <Button variant="secondary" size="sm" onClick={clearFilters}>
                    Reset filters
                  </Button>
                ) : undefined
              }
            />
          </div>
        ) : (
          <>
            {/* Mobile Compact Row List */}
            <div className="lg:hidden space-y-3">
              {visibleListings.map((property) => (
                <PublicPropertyRowCard
                  key={property.id}
                  property={property}
                  onScheduleVisit={setVisitProperty}
                />
              ))}
            </div>

            {/* Desktop 3-Column Property Grid */}
            <div className="hidden lg:grid grid-cols-3 gap-6">
              {visibleListings.map((property) => (
                <PublicPropertyCard
                  key={property.id}
                  property={property}
                  onScheduleVisit={setVisitProperty}
                />
              ))}
            </div>
          </>
        )
      ) : allVacantRooms.length === 0 ? (
        <div className="rounded-2xl border border-edge bg-card shadow-card">
          <EmptyState
            icon={<DoorOpen className="h-4 w-4" />}
            title="No available rooms match your filters"
            description="Adjust your monthly budget, city, or occupant filter, or check Buildings to send an inquiry."
            action={
              hasActiveFilters ? (
                <Button variant="secondary" size="sm" onClick={clearFilters}>
                  Reset filters
                </Button>
              ) : (
                <Button variant="secondary" size="sm" onClick={() => setCatalogTab("buildings")}>
                  View buildings
                </Button>
              )
            }
          />
        </div>
      ) : (
        <>
          {/* Mobile Compact Room Rows */}
          <div className="lg:hidden space-y-3">
            {allVacantRooms.map((item) => (
              <PublicRoomRowCard key={item.room.id} item={item} />
            ))}
          </div>

          {/* Desktop 3-Column Shared Room Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {allVacantRooms.map((item) => (
              <PublicRoomCard key={item.room.id} item={item} />
            ))}
          </div>
        </>
      )}

      {/* Mobile Filter Bottom Sheet */}
      <PublicFilterSheet
        open={filterSheetOpen}
        onClose={() => setFilterSheetOpen(false)}
        quickMode={quickMode}
        onQuickModeChange={setQuickMode}
        city={city}
        onCityChange={setCity}
        cities={cities}
        maxRent={maxRent}
        onMaxRentChange={setMaxRent}
        capacity={capacity}
        onCapacityChange={setCapacity}
        resultCount={visibleListings.length}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      {/* Viewing Appointment Modal */}
      {visitProperty && (
        <ScheduleVisitModal
          open={Boolean(visitProperty)}
          onClose={() => setVisitProperty(null)}
          property={visitProperty}
          availableRooms={visitProperty.rooms.filter((r) => r.is_available)}
        />
      )}
    </div>
  );
}
