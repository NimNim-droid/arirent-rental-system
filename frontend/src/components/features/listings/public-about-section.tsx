import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Building2, ShieldCheck } from "lucide-react";

const POINTS = [
  {
    number: "1",
    title: "Managed directly",
    description: "Every building is operated by the landlord team with no brokers or middlemen.",
  },
  {
    number: "2",
    title: "Metered electricity with photo proof",
    description: "Monthly readings are logged per room so you can verify usage inside your account.",
  },
  {
    number: "3",
    title: "Flexible online payments",
    description: "Settle monthly statements via GCash, Maya, bank transfer, card, or QR Ph.",
  },
  {
    number: "4",
    title: "Repairs and digital lease records",
    description: "Report maintenance requests from your phone and view house rules or leases anytime.",
  },
];

export function PublicAboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about-us"
      aria-label="Why choose AriRent"
      className="scroll-mt-24 py-4"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 items-center">
        {/* Left: Clean Architectural Photo + Real Factual Management Callout */}
        <div className="lg:col-span-6 relative">
          <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-inset shadow-card ring-1 ring-inset ring-black/10 dark:ring-white/10">
            {!imageError ? (
              <img
                src="/images/about-interior.jpg"
                alt="Bright, move-in-ready modern Philippine rental apartment interior at AriRent"
                loading="lazy"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
                <Building2 className="h-7 w-7 stroke-[1.5]" />
                <span className="text-sm font-medium">AriRent Residences</span>
              </div>
            )}
          </div>

          {/* Honest factual callout (no invented ratings or reviews) */}
          <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-4 sm:right-4 sm:max-w-xs rounded-xl border border-edge bg-card/96 px-4 py-3.5 shadow-pop backdrop-blur-md">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-brand-gold-on-dark">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-fg">Direct landlord management</p>
                <p className="mt-0.5 text-xs text-muted leading-snug">
                  In-person viewings available 9:00 AM – 7:00 PM by appointment.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Clean Numbered Vertical Value Stack */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-fg">
              Why Choose AriRent?
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-fg-soft">
              Find an open room and visit in person first. Once you move in, your monthly bills,
              electricity meter photos, and repair tickets live in one place.
            </p>
          </div>

          <ol className="space-y-5">
            {POINTS.map((point) => (
              <li key={point.title} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold tabular-nums text-accent">
                  {point.number}
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-[15px] font-semibold text-fg">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-fg-soft">{point.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="pt-1">
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-strong active:scale-[0.97] transition-colors duration-150"
            >
              <span>Apply for a room</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
