import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button, buttonStyles } from "@/components/ui/button";
import { formatCompactCurrency } from "@/lib/formatters";
import { formatRoomLabel, normalizeExternalUrl, sanitizePhoneHref } from "./listing-helpers";

interface ContactLandlordCardProps {
  property: {
    id: string;
    name: string;
    contact_name?: string | null;
    contact_phone?: string | null;
    contact_email?: string | null;
    messenger_url?: string | null;
  };
  applyRoom?: {
    id: string;
    room_number: string;
    is_available: boolean;
    status?: string;
    rent?: number;
    advance_months?: number;
    deposit_months?: number;
  } | null;
  /** Optional starting rent shown on the desktop sidebar for building pages */
  startingRent?: number | null;
  /** Optional formatted rent range shown on the desktop sidebar for building pages */
  rentSummary?: string | null;
  /** Promotes Apply to primary when the visitor already requested a viewing for this room */
  hasRequestedVisit?: boolean;
  /** Hides the primary/secondary CTA buttons on mobile (< lg) where MobileListingActionBar already pins them */
  hideMobileActions?: boolean;
  onScheduleVisit: () => void;
}

export function ContactLandlordCard({
  property,
  applyRoom = null,
  startingRent = null,
  rentSummary = null,
  hasRequestedVisit = false,
  hideMobileActions = false,
  onScheduleVisit,
}: ContactLandlordCardProps) {
  const [copied, setCopied] = useState(false);

  const dialPhone = sanitizePhoneHref(property.contact_phone);
  const messengerHref = normalizeExternalUrl(property.messenger_url);
  const contactPerson = property.contact_name || "Property Management Office";
  const hasDirectContact = Boolean(dialPhone || messengerHref || property.contact_email);
  const applyHref = applyRoom?.is_available ? `/register?room=${applyRoom.id}` : null;
  const applyRoomLabel = applyRoom ? formatRoomLabel(applyRoom.room_number) : null;
  const buildingRentText =
    rentSummary ?? (startingRent != null ? formatCompactCurrency(startingRent) : null);
  const compactMobileTrustOnly = hideMobileActions && !hasDirectContact;

  const copyPhone = async () => {
    if (!property.contact_phone) return;
    try {
      await navigator.clipboard.writeText(property.contact_phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <>
      {compactMobileTrustOnly && (
        <div className="flex items-center gap-2 px-1 py-1 text-xs text-muted lg:hidden">
          <UserCheck className="h-4 w-4 shrink-0 text-faint" />
          <p className="min-w-0 leading-relaxed">
            Managed directly by <span className="font-medium text-fg">{contactPerson}</span>
            {" · "}No broker fees
          </p>
        </div>
      )}

      <Card
        className={
          compactMobileTrustOnly
            ? "hidden lg:block p-5 space-y-4 shadow-none"
            : "p-4 sm:p-5 space-y-4 shadow-none"
        }
      >
      {/* Desktop Sticky Price Header (keeps price paired with actions while scrolling on desktop) */}
      {applyRoom?.rent != null ? (
        <div className="hidden lg:block border-b border-edge pb-4">
          <p className="text-xs font-medium text-muted">Monthly rent</p>
          <p className="mt-0.5 text-2xl font-semibold tracking-tight text-fg tabular-nums">
            {formatCompactCurrency(applyRoom.rent)}
            <span className="text-xs font-normal text-muted"> / month</span>
          </p>
          {applyRoom.advance_months != null && applyRoom.deposit_months != null && (
            <p className="mt-1 text-xs text-muted tabular-nums">
              {applyRoom.advance_months} mo advance + {applyRoom.deposit_months} mo deposit
            </p>
          )}
        </div>
      ) : buildingRentText ? (
        <div className="hidden lg:block border-b border-edge pb-4">
          <p className="text-xs font-medium text-muted">Monthly rent</p>
          <p className="mt-0.5 text-2xl font-semibold tracking-tight text-fg tabular-nums">
            {buildingRentText}
            <span className="text-xs font-normal text-muted"> / month</span>
          </p>
        </div>
      ) : null}

      {/* Primary Workflow Actions — hidden on mobile when sticky bottom bar handles them */}
      <div className={hideMobileActions ? "hidden lg:block space-y-3" : "space-y-3"}>
        {hasRequestedVisit && applyRoom?.is_available && (
          <div className="flex items-start gap-2 rounded-lg border border-success-border bg-success-bg px-3 py-2 text-xs text-success-fg">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Viewing requested for {applyRoomLabel}. Ready to reserve? Your details are saved.
            </span>
          </div>
        )}

        <div className="space-y-2.5">
          {applyHref ? (
            hasRequestedVisit ? (
              <>
                <Link
                  to={applyHref}
                  className={buttonStyles({
                    variant: "primary",
                    size: "lg",
                    className: "h-11 w-full rounded-xl justify-center text-sm font-semibold",
                  })}
                >
                  <span>Apply for {applyRoomLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={onScheduleVisit}
                  className="h-11 w-full rounded-xl justify-center text-sm font-semibold text-fg"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Request Another Visit</span>
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={onScheduleVisit}
                  className="h-11 w-full rounded-xl justify-center text-sm font-semibold"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book a Free Visit</span>
                </Button>

                <Link
                  to={applyHref}
                  className={buttonStyles({
                    variant: "secondary",
                    size: "lg",
                    className: "h-11 w-full rounded-xl justify-center text-sm font-semibold text-fg",
                  })}
                >
                  <span>Apply for {applyRoomLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )
          ) : (
            <>
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={onScheduleVisit}
                className="h-11 w-full rounded-xl justify-center text-sm font-semibold"
              >
                <Calendar className="h-4 w-4" />
                <span>
                  {applyRoom ? "Inquire About Similar Rooms" : "Book a Building Visit"}
                </span>
              </Button>

              {applyRoom && (
                <p className="text-center text-xs text-muted">
                  {applyRoomLabel} is currently{" "}
                  {applyRoom.status === "reserved" ? "reserved pending review" : "occupied"}.
                </p>
              )}
            </>
          )}
        </div>

        {/* Short scannable trust points */}
        <ul className="space-y-1.5 pt-1 text-xs text-fg-soft">
          <li className="flex items-center gap-2">
            <Check className="h-3.5 w-3.5 shrink-0 text-success-fg" />
            <span>Free in-person viewing — no account needed</span>
          </li>
          {applyHref && (
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-success-fg" />
              <span>₱0 due today — move-in fees payable after approval</span>
            </li>
          )}
        </ul>
      </div>

      {/* Leasing Management Identity */}
      <div
        className={
          hideMobileActions
            ? "flex items-start justify-between gap-3 lg:border-t lg:border-edge lg:pt-4"
            : "flex items-start justify-between gap-3 border-t border-edge pt-4"
        }
      >
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted">
            {hasDirectContact ? "Direct leasing contact" : "Managed directly by"}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-fg truncate">{contactPerson}</p>
          <p className="text-xs text-muted truncate">
            {property.name}
            {!hasDirectContact ? " · Direct landlord, no broker fees" : ""}
          </p>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-edge bg-inset text-muted">
          <UserCheck className="h-4 w-4" />
        </div>
      </div>

      {/* Direct Communication Channels (only rendered when configured) */}
      {hasDirectContact && (
        <div className="space-y-2 border-t border-edge pt-3.5">
          {dialPhone && (
            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${dialPhone}`}
                className="flex flex-1 items-center justify-center gap-1.5 h-11 sm:h-9 rounded-lg border border-edge bg-inset px-2.5 text-xs font-semibold text-fg hover:border-edge-strong hover:bg-hover transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-accent shrink-0" />
                <span className="tabular-nums truncate">{property.contact_phone}</span>
              </a>
              <a
                href={`sms:${dialPhone}`}
                title="Send SMS"
                className="flex h-11 sm:h-9 items-center justify-center gap-1 rounded-lg border border-edge bg-inset px-3 text-xs font-medium text-fg-soft hover:border-edge-strong hover:bg-hover transition-colors"
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>SMS</span>
              </a>
              <button
                type="button"
                onClick={copyPhone}
                title="Copy phone number"
                className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-edge bg-inset text-muted hover:text-fg hover:bg-hover cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={copied ? "Phone number copied" : "Copy phone number"}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-success-fg" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          )}

          {messengerHref && (
            <a
              href={messengerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 sm:h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-edge bg-inset px-3 text-xs font-semibold text-fg hover:border-edge-strong hover:bg-hover transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-accent shrink-0" />
              <span>Message on Messenger</span>
            </a>
          )}

          {property.contact_email && (
            <a
              href={`mailto:${property.contact_email}`}
              className="flex h-11 sm:h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-edge bg-inset px-3 text-xs font-medium text-fg-soft hover:border-edge-strong hover:bg-hover transition-colors min-w-0"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-muted" />
              <span className="truncate">{property.contact_email}</span>
            </a>
          )}
        </div>
      )}
      </Card>
    </>
  );
}
