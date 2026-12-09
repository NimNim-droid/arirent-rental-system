import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  Maximize2,
  ScrollText,
  Share2,
  Users,
  Zap,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import {
  ContactLandlordCard,
  MobileListingActionBar,
  MoveInTermsCard,
  PhotoGallery,
  ScheduleVisitModal,
  SiblingRoomsGrid,
  formatRoomLabel,
  usePublicRoomDetail,
} from "@/components/features/listings";
import { formatCompactCurrency } from "@/lib/formatters";

export default function PublicRoomDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    room,
    loading,
    error,
    visitOpen,
    setVisitOpen,
    hasRequestedVisit,
    markVisitRequested,
    combinedPhotos,
    isUsingBuildingPhotoFallback,
  } = usePublicRoomDetail(id);
  const [shared, setShared] = useState(false);
  const shareTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (shareTimeoutRef.current !== null) {
        window.clearTimeout(shareTimeoutRef.current);
      }
    };
  }, []);

  const handleShare = async () => {
    if (!room || !room.property) return;
    const shareUrl = window.location.href;
    const label = formatRoomLabel(room.room_number);
    const shareTitle = `${label} — ${room.property.name}`;
    const shareText = `${label} at ${room.property.name} (${formatCompactCurrency(room.rent)}/mo)`;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        // Fall through to clipboard if native share is unsupported or blocked
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShared(true);
      if (shareTimeoutRef.current !== null) {
        window.clearTimeout(shareTimeoutRef.current);
      }
      shareTimeoutRef.current = window.setTimeout(() => {
        setShared(false);
        shareTimeoutRef.current = null;
      }, 2000);
    } catch {
      // Ignore clipboard permission failure
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-5">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-9 w-72" />
        <Skeleton className="h-64 sm:h-80 w-full rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <Skeleton className="h-20 w-full rounded-xl" />
            <Skeleton className="h-36 w-full rounded-xl" />
            <Skeleton className="h-48 w-full rounded-xl" />
          </div>
          <Skeleton className="hidden lg:block lg:col-span-4 h-80 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !room || !room.property) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        <Card>
          <EmptyState
            title="Unit Listing Not Found"
            description={error || "This unit may no longer be listed publicly."}
            action={
              <Link
                to="/properties?mode=vacant&tab=rooms"
                className={buttonStyles({ variant: "secondary", size: "md" })}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Browse Available Rooms</span>
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const building = room.property;
  const roomLabel = formatRoomLabel(room.room_number);
  const applyHref = room.is_available ? `/register?room=${room.id}` : null;
  const siblingVacantCount = building.other_available_rooms.length;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-3 pb-6 sm:pt-7 lg:pb-10 space-y-5 sm:space-y-6">
      {/* Top Bar: Thumb-friendly Back button on mobile, Breadcrumb on sm+, plus Share */}
      <div className="flex items-center justify-between gap-3">
        <Link
          to={`/properties/${building.id}`}
          className="inline-flex sm:hidden items-center gap-1.5 min-h-[44px] -ml-1.5 px-1.5 text-sm font-medium text-fg-soft active:text-fg min-w-0"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span className="truncate">{building.name}</span>
        </Link>

        <nav
          aria-label="Breadcrumb"
          className="hidden sm:flex items-center gap-1.5 text-xs text-muted min-w-0"
        >
          <Link to="/properties" className="hover:text-accent transition-colors shrink-0 font-medium">
            Properties
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/properties/${building.id}`}
            className="hover:text-accent transition-colors truncate"
          >
            {building.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-fg shrink-0">{roomLabel}</span>
        </nav>

        <button
          type="button"
          onClick={handleShare}
          aria-label={shared ? "Listing link copied" : "Share listing link"}
          className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[36px] px-3 rounded-lg border border-edge bg-card text-xs font-medium text-fg-soft hover:bg-hover hover:text-fg active:scale-[0.98] transition-[background-color,color,transform] duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {shared ? (
            <>
              <Check className="h-3.5 w-3.5 text-success-fg" />
              <span className="text-fg">Copied</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </>
          )}
        </button>
      </div>

      {/* Room Title, Location, and Clear Monthly Rent Summary */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-fg">
              {roomLabel}
            </h1>
            {!room.is_available && (
              <Badge
                variant={room.status === "reserved" ? "warning" : "neutral"}
                className="rounded-md px-2 py-0.5 text-xs shrink-0"
              >
                {room.status === "reserved" ? "Reserved" : "Occupied"}
              </Badge>
            )}
          </div>
          <p className="mt-1 flex items-start sm:items-center gap-1.5 text-sm text-fg-soft">
            <MapPin className="h-4 w-4 shrink-0 text-accent mt-0.5 sm:mt-0" />
            <span className="min-w-0">
              <Link
                to={`/properties/${building.id}`}
                className="font-semibold text-fg hover:text-accent transition-colors"
              >
                {building.name}
              </Link>
              <span className="text-muted">
                {" "}
                &middot; {building.address}, {building.city}
              </span>
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-0.5 sm:text-right border-t border-edge pt-2.5 sm:border-t-0 sm:pt-0">
          <p className="text-xl sm:text-3xl font-bold tracking-tight text-fg tabular-nums">
            {formatCompactCurrency(room.rent)}
            <span className="text-xs sm:text-sm font-medium text-muted"> / month</span>
          </p>
          <p className="text-xs text-muted tabular-nums">
            {room.is_available && (
              <>
                <span className="font-medium text-fg-soft">Available now</span>
                <span> &middot; </span>
              </>
            )}
            {room.advance_months} mo advance &middot; {room.deposit_months} mo deposit
          </p>
        </div>
      </div>

      {/* Unavailable Unit Banner */}
      {!room.is_available && (
        <div
          role="status"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-xs sm:text-[13px] text-warning-fg"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="font-semibold">
                {roomLabel} is currently{" "}
                {room.status === "reserved" ? "reserved" : "occupied"}.
              </strong>{" "}
              {room.status === "reserved"
                ? "An application is pending landlord review."
                : "This unit is currently leased."}{" "}
              You can inquire with management or inspect other available rooms below.
            </p>
          </div>
          {siblingVacantCount > 0 && (
            <a
              href="#other-vacant-rooms"
              className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 shrink-0 self-start sm:self-center"
            >
              <span>
                View {siblingVacantCount} available {siblingVacantCount === 1 ? "room" : "rooms"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}

      {/* Returning Visitor Confirmation Banner (after booking a viewing in this session) */}
      {hasRequestedVisit && applyHref && (
        <div
          role="status"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-success-border bg-success-bg px-4 py-3 text-xs sm:text-[13px] text-success-fg"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="font-semibold">Viewing request sent for {roomLabel}.</strong>{" "}
              Management will contact you to confirm your visit. Already inspected? Apply anytime—your
              details are saved.
            </p>
          </div>
          <Link
            to={applyHref}
            className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 shrink-0 self-start sm:self-center"
          >
            <span>Apply now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Photo Gallery with honest fallback badge if room has no dedicated interior photos */}
      <PhotoGallery
        photos={combinedPhotos}
        title={`${roomLabel} — ${building.name}`}
        kind="room"
        fallbackBadge={
          isUsingBuildingPhotoFallback ? "Building photo · Inspect room on visit" : undefined
        }
      />

      {/* Main Content + Desktop Sticky Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Unified 3-Column Key Specs Strip (replaces 4 repetitive cards) */}
          <Card className="grid grid-cols-3 divide-x divide-edge py-3.5 px-1">
            <div className="flex flex-col items-center text-center px-2">
              <Users className="h-4 w-4 text-muted" />
              <p className="mt-1.5 text-[13px] sm:text-sm font-semibold text-fg tabular-nums">
                Max {room.capacity} {room.capacity === 1 ? "person" : "people"}
              </p>
              <p className="text-xs text-muted">Occupancy</p>
            </div>

            <div className="flex flex-col items-center text-center px-2">
              <Maximize2 className="h-4 w-4 text-muted" />
              <p className="mt-1.5 text-[13px] sm:text-sm font-semibold text-fg tabular-nums">
                {room.floor_area != null ? `${room.floor_area} sqm` : "Studio"}
              </p>
              <p className="text-xs text-muted">
                {room.floor_area != null ? "Floor area" : "Unit type"}
              </p>
            </div>

            <div className="flex flex-col items-center text-center px-2">
              <Zap className="h-4 w-4 text-muted" />
              <p className="mt-1.5 text-[13px] sm:text-sm font-semibold text-fg">Sub-metered</p>
              <p className="text-xs text-muted">Utilities</p>
            </div>
          </Card>

          {/* Unit Overview & Inclusions */}
          <Card className="p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
                About {roomLabel}
              </h2>
              <p className="text-sm text-fg-soft leading-relaxed whitespace-pre-line">
                {room.description ||
                  `Private residential unit at ${building.name} with individual electric and water sub-meters. Book a free in-person visit to inspect the layout, lighting, and ventilation firsthand.`}
              </p>
            </div>

            {room.amenities.length > 0 && (
              <div className="space-y-2.5 border-t border-edge pt-4">
                <h3 className="text-xs font-semibold text-muted">Room inclusions &amp; features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-[13px] text-fg-soft">
                      <Check className="h-4 w-4 text-success-fg shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {building.amenities.length > 0 && (
              <div className="space-y-2.5 border-t border-edge pt-4">
                <h3 className="text-xs font-semibold text-muted">Shared building facilities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {building.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-[13px] text-fg-soft">
                      <Check className="h-4 w-4 text-muted shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* Clear Move-In Cost Breakdown */}
          <MoveInTermsCard
            rent={room.rent}
            advanceMonths={room.advance_months}
            depositMonths={room.deposit_months}
            moveInTotal={room.move_in_total}
          />

          {/* Compact 3-Step Rental Flow Explainer (removes confusion between Visit vs Apply) */}
          {room.is_available && (
            <Card className="p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
                  How Renting This Room Works
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  Book a viewing first, or apply directly if you&apos;re ready to reserve
                </p>
              </div>

              <ol className="space-y-3.5">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent tabular-nums">
                    1
                  </span>
                  <div className="min-w-0 text-[13px] leading-relaxed">
                    <p className="font-semibold text-fg">Book a free in-person visit</p>
                    <p className="text-xs text-fg-soft mt-0.5">
                      Pick a preferred date to inspect the room with management. No account needed
                      and no commitment.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent tabular-nums">
                    2
                  </span>
                  <div className="min-w-0 text-[13px] leading-relaxed">
                    <p className="font-semibold text-fg">
                      Apply online to hold {roomLabel}
                    </p>
                    <p className="text-xs text-fg-soft mt-0.5">
                      Creates your resident account and reserves the unit while the landlord reviews
                      your application.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent tabular-nums">
                    3
                  </span>
                  <div className="min-w-0 text-[13px] leading-relaxed">
                    <p className="font-semibold text-fg">Pay move-in fees only after approval</p>
                    <p className="text-xs text-fg-soft mt-0.5 tabular-nums">
                      The {formatCompactCurrency(room.move_in_total)} move-in settlement is due only once
                      management approves your lease.
                    </p>
                  </div>
                </li>
              </ol>
            </Card>
          )}

          {/* House Rules (when configured) */}
          {building.house_rules && (
            <Card className="p-5 sm:p-6 space-y-2.5">
              <div className="flex items-center gap-2">
                <ScrollText className="h-4 w-4 text-muted" />
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
                  Building House Rules
                </h2>
              </div>
              <p className="text-sm text-fg-soft leading-relaxed whitespace-pre-line">
                {building.house_rules}
              </p>
            </Card>
          )}

          {/* Other Vacant Units in Same Building */}
          {siblingVacantCount > 0 && (
            <div id="other-vacant-rooms" className="scroll-mt-20">
              <SiblingRoomsGrid
                buildingId={building.id}
                buildingName={building.name}
                rooms={building.other_available_rooms}
              />
            </div>
          )}
        </div>

        {/* Desktop Sticky Action Sidebar / Mobile Direct Contact Card (without duplicate CTAs) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
          <ContactLandlordCard
            property={building}
            applyRoom={{
              id: room.id,
              room_number: room.room_number,
              is_available: room.is_available,
              status: room.status,
              rent: room.rent,
              advance_months: room.advance_months,
              deposit_months: room.deposit_months,
            }}
            hasRequestedVisit={hasRequestedVisit}
            hideMobileActions
            onScheduleVisit={() => setVisitOpen(true)}
          />
        </aside>
      </div>

      {/* Single Mobile Sticky Action Bar */}
      <MobileListingActionBar
        priceLabel="Monthly Rent"
        priceAmount={room.rent}
        onScheduleVisit={() => setVisitOpen(true)}
        visitLabel={room.is_available ? "Book Visit" : "Inquire"}
        applyHref={applyHref}
        applyLabel={hasRequestedVisit ? "Apply Now" : "Apply"}
        primaryAction={hasRequestedVisit ? "apply" : "visit"}
      />

      {/* Viewing Inquiry Bottom Sheet / Modal */}
      <ScheduleVisitModal
        open={visitOpen}
        onClose={() => setVisitOpen(false)}
        property={building}
        selectedRoom={
          room.is_available
            ? {
                id: room.id,
                room_number: room.room_number,
                rent: room.rent,
                is_available: room.is_available,
              }
            : null
        }
        onSubmitted={room.is_available ? markVisitRequested : undefined}
      />
    </div>
  );
}
