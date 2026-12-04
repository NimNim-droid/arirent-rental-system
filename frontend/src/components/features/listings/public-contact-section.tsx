import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Check, Clock, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildPropertiesCatalogUrl, sanitizePhoneHref, type PrimaryLandlordContact } from "./listing-helpers";

interface PublicContactSectionProps {
  contact: PrimaryLandlordContact | null;
}

/**
 * Clean leasing-office contact card for the Home page.
 * Focuses purely on direct ways to reach management (Call, Messenger, Email, hours);
 * room-specific viewing requests live inside each Building and Room detail page.
 */
export function PublicContactSection({ contact }: PublicContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const dialPhone = sanitizePhoneHref(contact?.contactPhone);
  const hasPhone = Boolean(dialPhone && contact?.contactPhone);
  const hasDirectChannels = Boolean(hasPhone || contact?.contactEmail || contact?.messengerUrl);

  const openRoomsUrl = buildPropertiesCatalogUrl({ mode: "vacant", tab: "rooms" });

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
      <div className="overflow-hidden rounded-2xl border border-edge bg-card shadow-card lg:grid lg:grid-cols-12">
        {/* Left: Leasing Office Identity, Address & Hours */}
        <div className="p-5 sm:p-7 lg:col-span-6 space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-fg">
              Contact leasing office
            </h2>
            <p className="text-[13px] sm:text-sm leading-relaxed text-fg-soft">
              Have a question about rooms, monthly rates, or house rules? Reach our management team
              directly.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            <p className="text-[15px] font-semibold text-fg">
              {contact?.contactName || "AriRent Leasing Office"}
            </p>

            {contact && (
              <p className="flex items-start gap-2.5 text-[13px] sm:text-sm text-fg-soft">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.75] text-muted" />
                <span>
                  {contact.address}, {contact.city}
                </span>
              </p>
            )}

            <p className="flex items-start gap-2.5 text-[13px] sm:text-sm text-fg-soft">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.75] text-muted" />
              <span>
                Viewings <strong className="font-semibold text-fg">9:00 AM – 7:00 PM</strong> by
                appointment
              </span>
            </p>
          </div>
        </div>

        {/* Right: Direct Contact Channels (Phone / Messenger / Email) or Guided Browse CTA */}
        <div className="border-t lg:border-t-0 lg:border-l border-edge bg-inset/45 p-5 sm:p-7 lg:col-span-6 flex flex-col justify-between gap-4">
          {hasDirectChannels ? (
            <>
              <div className="space-y-2.5">
                {hasPhone && contact?.contactPhone && (
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${dialPhone}`}
                      className="inline-flex h-11 flex-1 min-w-0 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-strong active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span className="truncate tabular-nums">{contact.contactPhone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      title="Copy phone number"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-edge bg-card text-muted hover:border-edge-strong hover:bg-hover hover:text-fg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-success-fg" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                )}

                {contact?.messengerUrl && (
                  <a
                    href={contact.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-edge bg-card px-4 text-sm font-semibold text-fg shadow-soft hover:border-edge-strong hover:bg-hover active:scale-[0.98] transition-[background-color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-fg-soft" />
                    <span>Message on Messenger</span>
                  </a>
                )}

                {contact?.contactEmail && (
                  <a
                    href={`mailto:${contact.contactEmail}`}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-edge bg-card px-4 text-sm font-medium text-fg-soft shadow-soft hover:border-edge-strong hover:bg-hover hover:text-fg active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-150 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-muted" />
                    <span className="truncate">{contact.contactEmail}</span>
                  </a>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-edge pt-3.5 text-[13px]">
                <span className="text-fg-soft">Want to inspect a room?</span>
                <Link
                  to={openRoomsUrl}
                  className="group inline-flex items-center gap-1 font-semibold text-fg hover:text-accent transition-colors duration-150 shrink-0"
                >
                  <span>Browse listings</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-3">
                <p className="text-[13px] sm:text-sm leading-relaxed text-fg-soft">
                  Open any building or room to compare photos, monthly rent, and request an
                  in-person viewing directly—no account required.
                </p>
                <Link
                  to={openRoomsUrl}
                  className="group inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-strong active:scale-[0.97] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <span>Browse available rooms</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-edge pt-3.5 text-[13px]">
                <span className="text-fg-soft">Already visited a room?</span>
                <Link
                  to="/register"
                  className="group inline-flex items-center gap-1 font-semibold text-fg hover:text-accent transition-colors duration-150 shrink-0"
                >
                  <span>Apply online</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
