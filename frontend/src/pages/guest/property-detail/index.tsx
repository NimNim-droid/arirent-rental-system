import { Link, useParams } from "react-router";
import { ArrowLeft, Check, MapPin, ScrollText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { buttonStyles } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import {
  ContactLandlordCard,
  MobileListingActionBar,
  PhotoGallery,
  PublicUnitList,
  ScheduleVisitModal,
  formatPropertyRentSummary,
  usePublicPropertyDetail,
} from "@/components/features/listings";

export default function PublicPropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    property,
    loading,
    error,
    unitFilter,
    setUnitFilter,
    visitOpen,
    setVisitOpen,
    selectedRoomForVisit,
    galleryPhotos,
    displayedRooms,
    openVisitForRoom,
  } = usePublicPropertyDetail(id);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-80 w-full rounded-xl" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
          <Skeleton className="h-72 w-full" />
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        <Card>
          <EmptyState
            title="Property Listing Unavailable"
            description={error || "This property may no longer be listed publicly."}
            action={
              <Link
                to="/properties"
                className={buttonStyles({ variant: "secondary", size: "md" })}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Available Properties</span>
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const availableRooms = property.rooms.filter((r) => r.is_available);
  const rentSummary = formatPropertyRentSummary(property);
  const availabilitySummary =
    availableRooms.length > 0
      ? `${availableRooms.length} ${availableRooms.length === 1 ? "unit" : "units"} available`
      : "Currently full";

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-2 pb-4 sm:pt-7 lg:pb-10 space-y-5 sm:space-y-6">
      {/* Compact Header Group: Navigation + Property Title + Rent Range */}
      <div className="space-y-2 sm:space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs text-muted">
          <Link
            to="/properties"
            className="inline-flex sm:hidden items-center gap-1.5 min-h-[44px] -ml-1.5 px-1.5 text-sm font-medium text-fg-soft active:text-fg"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>All Properties</span>
          </Link>

          <div className="hidden sm:flex items-center gap-1.5 min-w-0">
            <Link
              to="/properties"
              className="hover:text-accent transition-colors inline-flex items-center gap-1 shrink-0 font-medium"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Properties
            </Link>
            <span>/</span>
            <span className="truncate">{property.city}</span>
            <span>/</span>
            <span className="font-semibold text-fg truncate">{property.name}</span>
          </div>

          <span
            className={
              availableRooms.length > 0
                ? "text-xs font-medium text-fg-soft tabular-nums shrink-0"
                : "text-xs font-medium text-muted shrink-0"
            }
          >
            {availabilitySummary}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2.5">
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-fg leading-tight">
              {property.name}
            </h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              <span className="truncate">
                {property.address}, {property.city}
              </span>
            </p>
          </div>

          {rentSummary && (
            <div className="hidden sm:block sm:text-right shrink-0">
              <p className="text-xs font-medium text-muted">Monthly rent</p>
              <p className="text-2xl font-semibold tracking-tight text-fg tabular-nums">
                {rentSummary}
                <span className="text-xs font-normal text-muted"> / month</span>
              </p>
            </div>
          )}
        </div>
      </div>

      <PhotoGallery photos={galleryPhotos} title={property.name} kind="property" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-5 lg:gap-8">
          {(property.description || property.amenities.length > 0) && (
            <Card className="order-2 lg:order-1 p-4 sm:p-6 space-y-5 shadow-none">
              {property.description && (
                <div className="space-y-2">
                  <h2 className="text-sm font-semibold text-fg">About This Property</h2>
                  <p className="text-sm text-fg-soft leading-relaxed whitespace-pre-line">
                    {property.description}
                  </p>
                </div>
              )}

              {property.amenities.length > 0 && (
                <div className="space-y-2.5 border-t border-edge pt-4 first:border-t-0 first:pt-0">
                  <h3 className="text-xs font-semibold text-muted">
                    Amenities &amp; Facilities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {property.amenities.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-fg-soft">
                        <Check className="h-3.5 w-3.5 text-fg-soft shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          )}

          <div className="order-1 lg:order-2">
            <PublicUnitList
              propertyName={property.name}
              allRoomsCount={property.rooms.length}
              vacantCount={availableRooms.length}
              displayedRooms={displayedRooms}
              unitFilter={unitFilter}
              onUnitFilterChange={setUnitFilter}
              onScheduleVisit={(room) => openVisitForRoom(room)}
            />
          </div>

          {property.house_rules && (
            <Card className="order-3 p-4 sm:p-6 space-y-2.5 shadow-none">
              <div className="flex items-center gap-2">
                <ScrollText className="h-4 w-4 text-muted" />
                <h2 className="text-sm font-semibold text-fg">House Rules &amp; Policies</h2>
              </div>
              <p className="text-xs sm:text-sm text-fg-soft leading-relaxed whitespace-pre-line">
                {property.house_rules}
              </p>
            </Card>
          )}
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
          <ContactLandlordCard
            property={property}
            startingRent={property.starting_rent}
            rentSummary={rentSummary}
            hideMobileActions
            onScheduleVisit={() => openVisitForRoom(null)}
          />
        </aside>
      </div>

      <MobileListingActionBar
        priceLabel="Monthly rent"
        priceAmount={property.starting_rent}
        priceDisplay={rentSummary}
        onScheduleVisit={() => openVisitForRoom(null)}
        visitLabel="Book Visit"
        applyHref={null}
      />

      <ScheduleVisitModal
        open={visitOpen}
        onClose={() => setVisitOpen(false)}
        property={property}
        selectedRoom={selectedRoomForVisit}
        availableRooms={availableRooms}
      />
    </div>
  );
}
