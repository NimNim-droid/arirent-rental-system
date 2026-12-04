import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, Building2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useMediaQuery } from "@/lib/use-media-query";
import {
  FeaturedUnitsSection,
  LeasingStepsSection,
  PublicAboutSection,
  PublicContactSection,
  PublicFilterSheet,
  PublicHeroSection,
  PublicListingFilters,
  PublicMobileHome,
  PublicMobileInfoCard,
  PublicPropertyCard,
  PublicStatsStrip,
  ScheduleVisitModal,
  ScrollReveal,
  buildPropertiesCatalogUrl,
  computeLowestRent,
  usePublicListings,
} from "@/components/features/listings";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function PublicListingsPage() {
  const navigate = useNavigate();
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const {
    listings,
    visibleListings,
    featuredRooms,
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
    totals,
    primaryContact,
    visitProperty,
    setVisitProperty,
  } = usePublicListings();

  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const lowestRent = useMemo(() => computeLowestRent(listings), [listings]);

  return (
    <div>
      {/* Mobile and tablet: edge-to-edge hero + curved rising sheet. Only one hero is ever mounted. */}
      {!isDesktop && (
        <PublicMobileHome
          listings={visibleListings}
          featuredRooms={featuredRooms}
          loading={loading}
          totalVacant={totals.totalVacant}
          lowestRent={lowestRent}
          searchInput={searchInput}
          onSearchChange={setSearchInput}
          activeFilterCount={activeFilterCount}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
          onOpenFilterSheet={() => setFilterSheetOpen(true)}
          city={city}
          maxRent={maxRent}
          capacity={capacity}
        />
      )}

      {/* Desktop: full-bleed centered hero with clean white search bar embedded inside */}
      {isDesktop && (
        <PublicHeroSection
          totalBuildings={totals.totalBuildings}
          totalVacant={totals.totalVacant}
          lowestRent={lowestRent}
          loading={loading}
          onExploreClick={() => scrollToSection("properties")}
        >
          <PublicListingFilters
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
            onSubmitSearch={() => scrollToSection("properties")}
          />
        </PublicHeroSection>
      )}

      {/* Main Content Container */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 lg:pt-16 space-y-10 lg:space-y-24">
        {/* Desktop 3-Column Managed Properties Grid */}
        <section
          id="properties"
          aria-label="Managed properties"
          className="hidden lg:block scroll-mt-24 space-y-7"
        >
          <div className="flex items-end justify-between gap-6">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-fg">
                Discover available buildings
              </h2>
              <p className="text-[15px] text-fg-soft">
                Locations and open rooms managed directly by AriRent
                {!loading && !error && totals.totalVacant > 0
                  ? ` — ${totals.totalVacant} ${
                      totals.totalVacant === 1 ? "room" : "rooms"
                    } ready to view.`
                  : "."}
              </p>
            </div>

            <Link
              to="/properties"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-edge bg-card px-4 py-2 text-sm font-semibold text-fg hover:border-edge-strong hover:bg-hover active:scale-[0.97] transition-colors duration-150"
            >
              <span>View all properties</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-3 gap-6">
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
          ) : error ? (
            <div className="rounded-2xl border border-edge bg-card p-10 text-center space-y-3 shadow-card">
              <p className="text-sm font-medium text-danger-fg">{error}</p>
              <div>
                <Button variant="secondary" size="sm" onClick={fetchListings}>
                  <RefreshCw className="h-3.5 w-3.5" />
                  Try again
                </Button>
              </div>
            </div>
          ) : visibleListings.length === 0 ? (
            <div className="rounded-2xl border border-edge bg-card py-6 shadow-card">
              <EmptyState
                icon={<Building2 className="h-4 w-4" />}
                title={
                  hasActiveFilters
                    ? "No open properties match your filters"
                    : "All units are currently occupied"
                }
                description={
                  hasActiveFilters
                    ? "Try adjusting your city, monthly budget, or occupant filters."
                    : "Properties automatically appear here as soon as a room becomes vacant. You can still reach management below."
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
            <div className="grid grid-cols-3 gap-6">
              {visibleListings.map((property) => (
                <PublicPropertyCard
                  key={property.id}
                  property={property}
                  onScheduleVisit={setVisitProperty}
                />
              ))}
            </div>
          )}
        </section>

        {/* Desktop 3-Column Vacant Rooms Showcase */}
        <ScrollReveal className="hidden lg:block">
          <FeaturedUnitsSection rooms={featuredRooms} loading={loading} />
        </ScrollReveal>

        {/* Shared Across Mobile & Desktop: Clean Availability Strip */}
        <ScrollReveal>
          <PublicStatsStrip totals={totals} loading={loading} lowestRent={lowestRent} />
        </ScrollReveal>

        {/* Mobile & Tablet: Compact Tabbed Pull-Down Accordion Card (replaces long stacked info sections) */}
        {!isDesktop && (
          <ScrollReveal>
            <PublicMobileInfoCard />
          </ScrollReveal>
        )}

        {/* Desktop: Full 2-Column Photo + Value Stack and 4-Column Steps */}
        {isDesktop && (
          <>
            <ScrollReveal>
              <PublicAboutSection />
            </ScrollReveal>

            <ScrollReveal>
              <LeasingStepsSection />
            </ScrollReveal>
          </>
        )}

        {/* Contact Management & Viewing Quick-Booker */}
        <ScrollReveal>
          <PublicContactSection
            contact={primaryContact}
            properties={listings}
            onScheduleVisit={setVisitProperty}
          />
        </ScrollReveal>
      </div>

      {/* Mobile Filter Sheet — Applying jumps straight into /properties compact list */}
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
        onApply={() =>
          navigate(
            buildPropertiesCatalogUrl({
              q: searchInput,
              mode: quickMode,
              city,
              maxRent,
              capacity,
            })
          )
        }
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
