import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AriRentMark, Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import { PublicMobileBottomNav } from "@/components/features/listings";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/cn";

interface PublicNavLink {
  label: string;
  to: string;
  isHashLink?: boolean;
  matchPath?: string;
  matchHash?: string;
}

const NAV_LINKS: PublicNavLink[] = [
  { label: "Properties", to: "/properties", matchPath: "/properties" },
  { label: "Available rooms", to: "/properties?mode=vacant&tab=rooms" },
  { label: "How it works", to: "/#how-leasing-works", isHashLink: true, matchHash: "#how-leasing-works" },
  { label: "Why AriRent", to: "/#about-us", isHashLink: true, matchHash: "#about-us" },
  { label: "Contact", to: "/#contact", isHashLink: true, matchHash: "#contact" },
];

/** Smooth-scrolls to an in-page section, retrying while a lazy page is still mounting. */
function scrollToHashTarget(id: string, attempts = 12) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (attempts > 0) {
    window.setTimeout(() => scrollToHashTarget(id, attempts - 1), 100);
  }
}

export default function PublicLayout() {
  const { user } = useAuth();
  const { pathname, hash, search } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [footerLinksOpen, setFooterLinksOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const isHomePage = pathname === "/";
  const isOverHero = isHomePage && !scrolled && !mobileMenuOpen;

  // Track scroll position smoothly so header shifts from transparent over hero to solid frosted bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll to #section after in-app navigation (e.g. from /properties to /#contact)
  useEffect(() => {
    if (pathname !== "/" || !hash) return;
    const timer = window.setTimeout(() => scrollToHashTarget(hash.slice(1)), 60);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  // Turn "/#section" anchors into client-side navigation instead of full page reloads
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as HTMLElement | null)?.closest?.("a");
      const href = anchor?.getAttribute("href");
      if (!href || !href.startsWith("/#")) return;
      e.preventDefault();
      if (pathname === "/" && hash === href.slice(1)) {
        scrollToHashTarget(href.slice(2));
      } else {
        navigate(href);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, hash, navigate]);

  const portalPath = user?.role === "admin" ? "/admin/dashboard" : "/tenant/dashboard";
  const portalLabel = user?.role === "admin" ? "Manager portal" : "Tenant portal";

  // Show the public bottom nav on Home and Properties catalog (detail pages show MobileListingActionBar instead)
  const showMobileBottomNav = pathname === "/" || pathname === "/properties";
  const hasMobileActionBar =
    pathname.startsWith("/rooms/") || pathname.startsWith("/properties/");

  useEffect(() => {
    setMobileMenuOpen(false);
    setFooterLinksOpen(false);
  }, [pathname, hash, search]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const isNavItemActive = (item: PublicNavLink) => {
    if (item.label === "Available rooms") {
      return pathname === "/properties" && search.includes("tab=rooms");
    }
    if (item.label === "Properties") {
      return (
        (pathname === "/properties" && !search.includes("tab=rooms")) ||
        pathname.startsWith("/properties/") ||
        pathname.startsWith("/rooms/")
      );
    }
    if (item.isHashLink) {
      return pathname === "/" && hash === item.matchHash;
    }
    return false;
  };

  return (
    <div
      className={cn(
        "public-surface min-h-screen min-h-dvh bg-app text-fg flex flex-col",
        (showMobileBottomNav || hasMobileActionBar) &&
          "pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:pb-0"
      )}
    >
      {/* Smart Transparent-to-Solid Header */}
      <header
        className={cn(
          "z-30 transition-colors duration-200 ease-out",
          isHomePage ? "fixed top-0 inset-x-0" : "sticky top-0",
          isOverHero
            ? "border-b border-transparent bg-transparent"
            : "border-b border-edge bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/88 shadow-soft"
        )}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6">
          {/* Brand */}
          <Link
            to="/"
            className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isOverHero ? (
              <div className="inline-flex items-center gap-2.5">
                <AriRentMark size="sm" className="ring-white/25" />
                <div className="min-w-0 leading-tight">
                  <div className="flex items-baseline gap-0.5 text-sm font-bold tracking-tight">
                    <span className="text-white">Ari</span>
                    <span className="text-brand-gold-on-dark">Rent</span>
                  </div>
                  <span className="block text-[10px] font-medium text-white/75">
                    Residential Leasing
                  </span>
                </div>
              </div>
            ) : (
              <Logo variant="full" size="sm" subtitle="Residential Leasing" />
            )}
          </Link>

          {/* Desktop Centered Navigation */}
          <nav aria-label="Public navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = isNavItemActive(item);
              const classes = cn(
                "py-2 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm",
                isOverHero
                  ? active
                    ? "font-semibold text-white"
                    : "font-medium text-white/82 hover:text-white"
                  : active
                  ? "font-semibold text-fg"
                  : "font-medium text-fg-soft hover:text-fg"
              );

              if (item.isHashLink) {
                return (
                  <a key={item.label} href={item.to} className={classes}>
                    {item.label}
                  </a>
                );
              }

              return (
                <Link key={item.label} to={item.to} className={classes}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle
              compact
              className={cn(
                "h-10 w-10 rounded-full focus-visible:ring-offset-0",
                isOverHero
                  ? "border-white/25 bg-black/25 text-white backdrop-blur-md hover:bg-black/40 hover:border-white/35 [&_svg]:text-white"
                  : "border-edge bg-card text-fg-soft hover:border-edge-strong hover:bg-hover hover:text-fg [&_svg]:text-fg-soft dark:[&_svg]:text-amber-400"
              )}
            />

            {user ? (
              <Link to={portalPath} className="hidden sm:inline-flex">
                <Button
                  size="md"
                  variant="primary"
                  className={cn(
                    "h-9 rounded-full px-4 text-sm font-semibold active:scale-[0.97] transition-transform duration-150",
                    isOverHero && "bg-white text-brand-navy hover:bg-white/90"
                  )}
                >
                  <span>{portalLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className={cn(
                    "hidden sm:inline-flex items-center px-2.5 py-2 text-sm font-medium transition-colors duration-150 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isOverHero ? "text-white/90 hover:text-white" : "text-fg-soft hover:text-fg"
                  )}
                >
                  Sign in
                </Link>
                <Link to="/register" className="hidden md:inline-flex">
                  <Button
                    size="md"
                    variant="primary"
                    className={cn(
                      "h-9 rounded-full px-4 text-sm font-semibold active:scale-[0.97] transition-transform duration-150",
                      isOverHero && "bg-white text-brand-navy hover:bg-white/92"
                    )}
                  >
                    Apply online
                  </Button>
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={cn(
                "inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors duration-150 cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isOverHero
                  ? "border-white/25 bg-black/25 text-white backdrop-blur-md hover:bg-black/40"
                  : "border-edge bg-card text-fg-soft hover:border-edge-strong hover:bg-hover hover:text-fg"
              )}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-t border-edge bg-card px-4 py-4 shadow-pop animate-fade-in">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-edge">
              {NAV_LINKS.map((item) => {
                const active = isNavItemActive(item);
                const classes = cn(
                  "flex items-center justify-between py-3 text-[15px] transition-colors duration-150",
                  active ? "font-semibold text-fg" : "font-medium text-fg-soft hover:text-fg"
                );

                if (item.isHashLink) {
                  return (
                    <a
                      key={item.label}
                      href={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={classes}
                    >
                      <span>{item.label}</span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={classes}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2.5 pt-3 border-t border-edge">
              {user ? (
                <Link
                  to={portalPath}
                  onClick={() => setMobileMenuOpen(false)}
                  className="col-span-2"
                >
                  <Button size="lg" variant="primary" className="w-full h-11 rounded-full font-semibold">
                    <span>Open {portalLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button size="lg" variant="secondary" className="w-full h-11 rounded-full font-semibold">
                      Sign in
                    </Button>
                  </Link>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                    <Button size="lg" variant="primary" className="w-full h-11 rounded-full font-semibold">
                      Apply online
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Clean Airy Footer (collapsible Quick Links on mobile, full 3-column on desktop) */}
      <footer
        className={cn(
          "border-t border-edge bg-card",
          hasMobileActionBar ? "mt-6 lg:mt-16" : "mt-8 lg:mt-20"
        )}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10">
            <div className="lg:col-span-5 space-y-2">
              <Logo variant="full" size="sm" subtitle="Residential Leasing" />
              <p className="text-[13px] sm:text-sm text-fg-soft leading-relaxed max-w-sm">
                Direct landlord-managed rooms and residences with transparent monthly rates,
                in-person viewings, and online resident billing.
              </p>
            </div>

            <div className="lg:col-span-7">
              {/* Mobile collapsible pull-down trigger (bottom nav already covers core routes) */}
              <button
                type="button"
                aria-expanded={footerLinksOpen}
                aria-controls="mobile-footer-links"
                onClick={() => setFooterLinksOpen((prev) => !prev)}
                className="flex w-full items-center justify-between border-y border-edge py-3 text-left text-sm font-semibold text-fg lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                <span>Quick links</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted transition-transform duration-200 ease-out motion-reduce:transition-none",
                    footerLinksOpen && "rotate-180 text-fg"
                  )}
                />
              </button>

              <div
                id="mobile-footer-links"
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none lg:grid-rows-[1fr] lg:opacity-100",
                  footerLinksOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 invisible lg:visible"
                )}
              >
                <div className="overflow-hidden lg:overflow-visible">
                  <div className="grid grid-cols-2 gap-6 pt-4 pb-1 lg:py-0 lg:grid-cols-7 lg:gap-10">
                    <div className="col-span-1 lg:col-span-3 space-y-2.5">
                      <p className="text-xs sm:text-sm font-semibold text-fg">Explore</p>
                      <ul className="space-y-1 text-[13px] sm:text-sm text-fg-soft">
                        <li>
                          <Link
                            to="/properties"
                            className="inline-block py-1 hover:text-fg transition-colors duration-150"
                          >
                            Buildings
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/properties?mode=vacant&tab=rooms"
                            className="inline-block py-1 hover:text-fg transition-colors duration-150"
                          >
                            Available rooms
                          </Link>
                        </li>
                        <li>
                          <a
                            href="/#how-leasing-works"
                            className="inline-block py-1 hover:text-fg transition-colors duration-150"
                          >
                            How it works
                          </a>
                        </li>
                        <li>
                          <a
                            href="/#about-us"
                            className="inline-block py-1 hover:text-fg transition-colors duration-150"
                          >
                            Why AriRent
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div className="col-span-1 lg:col-span-4 space-y-2.5">
                      <p className="text-xs sm:text-sm font-semibold text-fg">Resident access</p>
                      <ul className="space-y-1 text-[13px] sm:text-sm text-fg-soft">
                        <li>
                          <a
                            href="/#contact"
                            className="inline-block py-1 hover:text-fg transition-colors duration-150"
                          >
                            Contact leasing office
                          </a>
                        </li>
                        <li>
                          <Link
                            to="/register"
                            className="inline-block py-1 hover:text-fg transition-colors duration-150"
                          >
                            Apply online
                          </Link>
                        </li>
                        <li>
                          <Link
                            to={user ? portalPath : "/login"}
                            className="inline-block py-1 hover:text-fg transition-colors duration-150"
                          >
                            {user ? `Go to ${portalLabel}` : "Sign in"}
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 lg:mt-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 lg:border-t lg:border-edge lg:pt-6 text-xs text-muted">
            <p>&copy; {new Date().getFullYear()} AriRent Residential Leasing</p>
            <p className="hidden sm:block">Direct landlord-managed properties</p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      {showMobileBottomNav && <PublicMobileBottomNav />}
    </div>
  );
}
