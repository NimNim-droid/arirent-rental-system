import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft, Building2 } from "lucide-react";
import { AriRentMark, Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { cn } from "@/lib/cn";

interface AuthSplitShellProps {
  children: ReactNode;
  /** Wider form column on desktop for multi-field forms such as tenant registration. */
  wideForm?: boolean;
  /** Shorter mobile backdrop height so longer forms open immediately above the fold. */
  compactMobileHero?: boolean;
  /** Short title displayed over the mobile architectural backdrop & desktop plate. */
  captionTitle?: string;
  captionBody?: string;
}

/**
 * Shared architectural shell for pre-login auth routes (/login and /register).
 * Uses only AriRent's scoped `.public-surface` palette so Admin and Tenant portals stay untouched.
 *
 * - Mobile (< lg): Edge-to-edge residence backdrop with floating translucent back/theme controls
 *   and a curved warm-surface sheet sweeping smoothly upward to house the form.
 * - Desktop (>= lg): Balanced asymmetric split with borderless form left and framed residence plate right.
 */
export function AuthSplitShell({
  children,
  wideForm = false,
  compactMobileHero = false,
  captionTitle = "AriRent Residences",
  captionBody = "Monthly statements, electricity meter photos, and direct repair requests in one resident portal.",
}: AuthSplitShellProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="public-surface min-h-screen min-h-dvh bg-app text-fg flex flex-col lg:grid lg:grid-cols-12">
      {/* ================= Mobile Edge-to-Edge Hero Backdrop (< lg) ================= */}
      <div
        className={cn(
          "relative w-full shrink-0 overflow-hidden bg-brand-navy lg:hidden",
          compactMobileHero ? "min-h-[188px] sm:min-h-[208px]" : "min-h-[244px] sm:min-h-[272px]"
        )}
      >
        {!imageError ? (
          <>
            <img
              src="/images/hero-residence.jpg"
              alt="Two-storey Philippine residential apartment homes at AriRent"
              fetchPriority="high"
              decoding="async"
              onError={() => setImageError(true)}
              className="absolute inset-0 h-full w-full object-cover object-[56%_58%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-brand-navy/78 via-brand-navy/50 to-brand-navy/90"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-brand-navy to-accent-strong"
          />
        )}

        {/* Floating Top Controls (no heavy navbar) */}
        <header
          className="relative z-10 flex items-center justify-between gap-3 px-4 pt-3.5 sm:px-6"
          style={{ paddingTop: "max(0.875rem, env(safe-area-inset-top, 0px))" }}
        >
          <Link
            to="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3.5 text-xs font-medium text-white backdrop-blur-md hover:bg-black/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Listings</span>
          </Link>

          <ThemeToggle
            compact
            className="rounded-full border-white/20 bg-black/25 text-white backdrop-blur-md hover:bg-black/40 hover:border-white/35 [&_svg]:text-white"
          />
        </header>

        {/* Centered Brand & Editorial Hero Greeting */}
        <div
          className={cn(
            "relative z-10 flex flex-col items-center justify-center px-6 text-center text-white",
            compactMobileHero ? "pt-4 pb-11" : "pt-6 pb-12"
          )}
        >
          <div className="inline-flex items-center gap-2 mb-2.5">
            <AriRentMark size="sm" className="ring-white/20" />
            <span className="text-sm font-semibold tracking-tight text-white">
              Ari<span className="text-brand-gold-on-dark">Rent</span>
            </span>
          </div>
          <p className="public-hero-enter text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight text-white">
            {captionTitle}
          </p>
        </div>
      </div>

      {/* ================= Left Column (Desktop) / Curved Rising Sheet (Mobile) ================= */}
      <div
        className={cn(
          "relative z-10 -mt-7 flex flex-1 flex-col rounded-t-[28px] bg-app shadow-[0_-10px_28px_-8px_rgba(15,23,42,0.18)] lg:mt-0 lg:rounded-none lg:shadow-none lg:min-h-dvh",
          wideForm ? "lg:col-span-7 xl:col-span-6" : "lg:col-span-6 xl:col-span-5"
        )}
      >
        {/* Desktop-only Clean Top Bar */}
        <header className="hidden lg:flex h-16 shrink-0 items-center justify-between gap-3 px-8">
          <Link
            to="/"
            className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Logo variant="full" size="sm" subtitle="Residential Leasing" />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-fg-soft hover:bg-hover hover:text-fg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to listings</span>
            </Link>
            <ThemeToggle compact />
          </div>
        </header>

        {/* Form Body */}
        <main
          className="flex flex-1 flex-col justify-start lg:justify-center px-5 sm:px-8 pt-7 sm:pt-8 lg:py-10"
          style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom, 0px))" }}
        >
          <div
            className={cn(
              "mx-auto w-full animate-fade-in",
              wideForm ? "max-w-[460px]" : "max-w-[390px]"
            )}
          >
            {children}
          </div>
        </main>
      </div>

      {/* ================= Right Column: Full-Height Architectural Plate (Desktop >= lg) ================= */}
      <aside
        aria-label="AriRent residence showcase"
        className={cn(
          "hidden lg:block p-4 pl-0",
          wideForm ? "lg:col-span-5 xl:col-span-6" : "lg:col-span-6 xl:col-span-7"
        )}
      >
        <div className="sticky top-4 h-[calc(100dvh-2rem)] min-h-[600px] w-full overflow-hidden rounded-2xl bg-brand-navy ring-1 ring-inset ring-black/10 dark:ring-white/10">
          {!imageError ? (
            <>
              <img
                src="/images/hero-residence.jpg"
                alt="Two-storey Philippine residential apartment homes at AriRent"
                fetchPriority="high"
                decoding="async"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-[55%_55%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-brand-navy/88 via-brand-navy/42 to-transparent"
              />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/70">
              <Building2 className="h-8 w-8 stroke-[1.5]" />
              <span className="text-sm font-medium">{captionTitle}</span>
            </div>
          )}

          {/* Quiet Caption */}
          <div className="public-hero-enter absolute inset-x-8 bottom-8 max-w-md space-y-1.5 text-white">
            <p className="text-2xl font-bold tracking-[-0.02em] leading-tight">
              {captionTitle}
            </p>
            <p className="text-sm leading-relaxed text-white/85">{captionBody}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
