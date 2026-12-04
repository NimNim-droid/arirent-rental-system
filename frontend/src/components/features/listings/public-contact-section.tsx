import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Check, Clock, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sanitizePhoneHref, type PrimaryLandlordContact } from "./listing-helpers";
import type { PublicProperty } from "@/lib/types";

interface PublicContactSectionProps {
  contact: PrimaryLandlordContact | null;
  properties: PublicProperty[];
  onScheduleVisit: (property: PublicProperty) => void;
}

export function PublicContactSection({
  contact,
  properties,
  onScheduleVisit,
}: PublicContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const dialPhone = sanitizePhoneHref(contact?.contactPhone);
  const hasDirectChannels = Boolean(
    (dialPhone && contact?.contactPhone) || contact?.contactEmail || contact?.messengerUrl
  );

  const handleCopyPhone = async () => {
    if (!contact?.contactPhone) return;
    try {
      await navigator.clipboard.writeText(contact.contactPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="contact" aria-label="Contact leasing office" className="scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-start">
        {/* Left: Direct Leasing Office Contact */}
        <div className="lg:col-span-5 space-y-5 sm:space-y-6">
          <div className="space-y-1.5 sm:space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-fg">
              Book a viewing or reach out
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-fg-soft">
              Call or message management directly, or pick a building to schedule an in-person
              visit.
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-[15px] sm:text-base font-semibold text-fg">
              {contact?.contactName || "AriRent Property Management"}
            </p>
            {contact && (
              <p className="text-sm text-muted">
                {contact.address}, {contact.city}
              </p>
            )}
          </div>

          {/* Mobile thumb-friendly quick actions when landlord channels are configured */}
          {hasDirectChannels && (
            <div className="flex flex-wrap gap-2.5 sm:hidden">
              {dialPhone && contact?.contactPhone && (
                <a
                  href={`tel:${dialPhone}`}
                  className="inline-flex h-11 flex-1 min-w-[120px] items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-strong active:scale-[0.97] transition-[background-color,transform] duration-150"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>Call</span>
                </a>
              )}
              {contact?.messengerUrl && (
                <a
                  href={contact.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 min-w-[120px] items-center justify-center gap-2 rounded-xl border border-edge bg-card px-4 text-sm font-semibold text-fg shadow-soft hover:bg-hover active:scale-[0.97] transition-[background-color,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-fg-soft" />
                  <span>Messenger</span>
                </a>
              )}
              {contact?.contactEmail && !contact?.messengerUrl && (
                <a
                  href={`mailto:${contact.contactEmail}`}
                  className="inline-flex h-11 flex-1 min-w-[120px] items-center justify-center gap-2 rounded-xl border border-edge bg-card px-4 text-sm font-semibold text-fg shadow-soft hover:bg-hover active:scale-[0.97] transition-[background-color,transform] duration-150"
                >
                  <Mail className="h-4 w-4 shrink-0 text-fg-soft" />
                  <span>Email</span>
                </a>
              )}
            </div>
          )}

          {hasDirectChannels ? (
            <div className="divide-y divide-edge border-y border-edge">
              {dialPhone && contact?.contactPhone && (
                <div className="flex items-center justify-between gap-3 py-3.5">
                  <a
                    href={`tel:${dialPhone}`}
                    className="inline-flex items-center gap-3 text-sm font-medium text-fg hover:text-accent transition-colors duration-150 min-w-0"
                  >
                    <Phone className="h-4 w-4 shrink-0 stroke-[1.75] text-muted" />
                    <span className="tabular-nums truncate">{contact.contactPhone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-hover hover:text-fg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-success-fg" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              )}

              {contact?.contactEmail && (
                <a
                  href={`mailto:${contact.contactEmail}`}
                  className="flex items-center gap-3 py-3.5 text-sm text-fg-soft hover:text-fg transition-colors duration-150 min-w-0"
                >
                  <Mail className="h-4 w-4 shrink-0 stroke-[1.75] text-muted" />
                  <span className="truncate">{contact.contactEmail}</span>
                </a>
              )}

              {contact?.messengerUrl && (
                <a
                  href={contact.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-3 py-3.5 text-sm text-fg-soft hover:text-fg transition-colors duration-150"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 stroke-[1.75] text-muted" />
                  <span>Message on Messenger</span>
                </a>
              )}

              <div className="flex items-center gap-3 py-3.5 text-sm text-fg-soft">
                <Clock className="h-4 w-4 shrink-0 stroke-[1.75] text-muted" />
                <span>
                  Viewings <strong className="font-semibold text-fg">9:00 AM – 7:00 PM</strong> by
                  appointment
                </span>
              </div>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-edge bg-card px-3.5 py-2.5 text-[13px] sm:text-sm text-fg-soft shadow-soft">
              <Clock className="h-4 w-4 shrink-0 stroke-[1.75] text-muted" />
              <span>
                Viewings <strong className="font-semibold text-fg">9:00 AM – 7:00 PM</strong> by
                appointment
              </span>
            </div>
          )}
        </div>

        {/* Right: Clean Building Viewing Card */}
        <div className="lg:col-span-7 rounded-2xl border border-edge bg-card p-5 sm:p-7 shadow-card space-y-5">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-fg">
              Pick a building to visit
            </h3>
            <p className="text-[13px] sm:text-sm text-fg-soft leading-relaxed">
              Choose a location to request an in-person appointment — no account required.
            </p>
          </div>

          {properties.length > 0 ? (
            <>
              <div className="divide-y divide-edge border-y border-edge">
                {properties.slice(0, 4).map((property) => (
                  <div
                    key={property.id}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <Link
                        to={`/properties/${property.id}`}
                        className="block truncate text-[15px] font-semibold text-fg hover:text-accent transition-colors duration-150"
                      >
                        {property.name}
                      </Link>
                      <p className="text-xs sm:text-[13px] text-muted truncate tabular-nums">
                        {property.city} &middot;{" "}
                        {property.available_rooms_count > 0
                          ? `${property.available_rooms_count} open ${
                              property.available_rooms_count === 1 ? "room" : "rooms"
                            }`
                          : "Waitlist / inquiry"}
                      </p>
                    </div>

                    <Button
                      type="button"
                      size="md"
                      variant="secondary"
                      onClick={() => onScheduleVisit(property)}
                      className="h-10 rounded-xl px-4 w-full sm:w-auto shrink-0 text-sm font-semibold text-fg active:scale-[0.97] transition-transform duration-150"
                    >
                      Book viewing
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl bg-inset/80 px-4 py-3.5 text-sm">
                <span className="text-[13px] sm:text-sm text-fg-soft">
                  Already visited a room and ready to reserve?
                </span>
                <Link
                  to="/register"
                  className="group inline-flex h-10 sm:h-auto w-full sm:w-auto items-center justify-center sm:justify-start gap-1.5 rounded-full sm:rounded-none border border-edge sm:border-0 bg-card sm:bg-transparent px-4 sm:px-0 text-sm font-semibold text-fg hover:text-accent active:scale-[0.98] sm:active:scale-100 transition-[color,transform] duration-150 shrink-0"
                >
                  <span>Submit rental application</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-edge bg-inset/60 p-4 sm:p-5 space-y-4">
              <p className="text-[13px] sm:text-sm leading-relaxed text-fg-soft">
                No buildings are open for scheduled visits right now. You can browse all listings
                or submit an early rental application.
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <Link
                  to="/register"
                  className="group inline-flex h-11 w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-strong active:scale-[0.97] transition-[background-color,transform] duration-150"
                >
                  <span>Submit rental application</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/properties"
                  className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-full border border-edge bg-card px-5 text-sm font-semibold text-fg hover:bg-hover active:scale-[0.97] transition-[background-color,transform] duration-150"
                >
                  Browse properties
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
