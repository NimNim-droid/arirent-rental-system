import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { ABOUT_POINTS } from "./public-about-section";
import { LEASING_STEPS } from "./leasing-steps-section";

type InfoTab = "why" | "steps";

/**
 * Compact mobile & tablet (< lg) progressive-disclosure card combining
 * "Why AriRent" and "How it works" into underline tabs with pull-down accordions.
 * Cuts lower-page mobile scroll length while keeping every detail one tap away.
 */
export function PublicMobileInfoCard() {
  const { hash } = useLocation();
  const [activeTab, setActiveTab] = useState<InfoTab>(
    hash === "#how-leasing-works" ? "steps" : "why"
  );
  const [openKey, setOpenKey] = useState<string | null>(null);

  // Sync tab automatically when user taps #about-us or #how-leasing-works in nav/footer
  useEffect(() => {
    if (hash === "#how-leasing-works") {
      setActiveTab("steps");
      setOpenKey(null);
    } else if (hash === "#about-us") {
      setActiveTab("why");
      setOpenKey(null);
    }
  }, [hash]);

  const handleTabChange = (tab: InfoTab) => {
    setActiveTab(tab);
    setOpenKey(null);
  };

  const toggleItem = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="about-us"
      aria-label="About AriRent and how renting works"
      className="relative scroll-mt-24 lg:hidden space-y-4"
    >
      {/* Secondary hash anchor target positioned without adding space-y margin */}
      <span
        id="how-leasing-works"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 scroll-mt-24"
      />

      {/* Clean Underline Tabs matching /properties */}
      <div
        role="tablist"
        aria-label="AriRent overview"
        className="flex items-center gap-6 border-b border-edge"
      >
        <button
          type="button"
          role="tab"
          id="mobile-info-tab-why"
          aria-selected={activeTab === "why"}
          aria-controls="mobile-info-panel-why"
          onClick={() => handleTabChange("why")}
          className={cn(
            "relative pb-3 text-[15px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm",
            activeTab === "why"
              ? "font-bold text-fg"
              : "font-medium text-muted hover:text-fg-soft"
          )}
        >
          Why AriRent
          {activeTab === "why" && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-fg"
            />
          )}
        </button>

        <button
          type="button"
          role="tab"
          id="mobile-info-tab-steps"
          aria-selected={activeTab === "steps"}
          aria-controls="mobile-info-panel-steps"
          onClick={() => handleTabChange("steps")}
          className={cn(
            "relative pb-3 text-[15px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm",
            activeTab === "steps"
              ? "font-bold text-fg"
              : "font-medium text-muted hover:text-fg-soft"
          )}
        >
          How it works
          {activeTab === "steps" && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-fg"
            />
          )}
        </button>
      </div>

      {/* Pull-Down Accordion Card */}
      <div
        role="tabpanel"
        id={activeTab === "why" ? "mobile-info-panel-why" : "mobile-info-panel-steps"}
        aria-labelledby={activeTab === "why" ? "mobile-info-tab-why" : "mobile-info-tab-steps"}
        className="overflow-hidden rounded-2xl border border-edge bg-card shadow-card"
      >
        {activeTab === "why" ? (
          <ul className="divide-y divide-edge">
            {ABOUT_POINTS.map((point) => {
              const Icon = point.icon;
              const itemKey = `why-${point.title}`;
              const isOpen = openKey === itemKey;

              return (
                <li key={point.title}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(itemKey)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150 hover:bg-hover/60 active:bg-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent dark:text-fg">
                        <Icon className="h-4 w-4 stroke-[1.9]" />
                      </span>
                      <span className="text-sm font-semibold text-fg leading-snug">
                        {point.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-muted transition-transform duration-200 ease-out motion-reduce:transition-none",
                        isOpen && "rotate-180 text-fg"
                      )}
                    />
                  </button>

                  <div
                    aria-hidden={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-[60px] pr-4 pb-4 text-[13px] leading-relaxed text-fg-soft">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <ol className="divide-y divide-edge">
            {LEASING_STEPS.map((step) => {
              const itemKey = `step-${step.number}`;
              const isOpen = openKey === itemKey;

              return (
                <li key={step.title}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(itemKey)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors duration-150 hover:bg-hover/60 active:bg-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-edge bg-brand-gold-soft text-xs font-bold tabular-nums text-brand-navy dark:border-brand-gold/25 dark:text-brand-gold">
                        {step.number}
                      </span>
                      <span className="text-sm font-semibold text-fg leading-snug">
                        {step.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-muted transition-transform duration-200 ease-out motion-reduce:transition-none",
                        isOpen && "rotate-180 text-fg"
                      )}
                    />
                  </button>

                  <div
                    aria-hidden={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-[60px] pr-4 pb-4 text-[13px] leading-relaxed text-fg-soft">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {/* Compact Card Footer Action */}
        <div className="flex items-center justify-between gap-2 border-t border-edge bg-inset/60 px-4 py-3 text-[13px]">
          <span className="text-fg-soft">Ready to reserve a room?</span>
          <Link
            to="/register"
            className="group inline-flex items-center gap-1 font-semibold text-fg hover:text-accent transition-colors duration-150 shrink-0"
          >
            <span>Apply online</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
