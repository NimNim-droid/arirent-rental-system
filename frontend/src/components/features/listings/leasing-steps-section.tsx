import { cn } from "@/lib/cn";

export const LEASING_STEPS = [
  {
    number: "01",
    title: "Browse rooms",
    body: "Compare real photos, monthly rent, capacity, and the exact advance and deposit required.",
  },
  {
    number: "02",
    title: "Visit in person",
    body: "Book a viewing window or message management directly to inspect the room. No account needed.",
  },
  {
    number: "03",
    title: "Apply online",
    body: "Submit your tenant application to hold your chosen room while the landlord reviews it.",
  },
  {
    number: "04",
    title: "Move in & manage",
    body: "Pay rent online, verify monthly electricity meter photos, and log repairs from your phone.",
  },
];

export function LeasingStepsSection() {
  return (
    <section
      id="how-leasing-works"
      aria-label="How renting works"
      className="scroll-mt-24 space-y-6 sm:space-y-8"
    >
      <div className="max-w-xl space-y-1.5">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-fg">
          How renting works
        </h2>
        <p className="text-sm sm:text-[15px] text-fg-soft">
          Inspect the room in person first, then apply online when you are ready.
        </p>
      </div>

      {/* Connected vertical stepper on mobile (< sm); clean 2-col / 4-col editorial grid on sm+ */}
      <ol className="sm:grid sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {LEASING_STEPS.map((item, index) => {
          const isLast = index === LEASING_STEPS.length - 1;
          return (
            <li
              key={item.title}
              className="relative flex gap-3.5 sm:block sm:border-t sm:border-edge-strong sm:pt-5 min-w-0"
            >
              {/* Mobile step rail */}
              <div className="flex flex-col items-center sm:hidden" aria-hidden="true">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-edge bg-brand-gold-soft text-xs font-bold tabular-nums text-brand-navy dark:border-brand-gold/25 dark:text-brand-gold">
                  {item.number}
                </span>
                {!isLast && <span className="my-1.5 w-px flex-1 bg-edge-strong" />}
              </div>

              <div
                className={cn(
                  "min-w-0 flex-1 space-y-1 sm:space-y-2",
                  !isLast && "pb-5 sm:pb-0"
                )}
              >
                <span className="hidden sm:block text-xs font-bold tabular-nums text-brand-gold">
                  {item.number}
                </span>
                <h3 className="text-[15px] sm:text-base font-semibold tracking-[-0.01em] text-fg leading-snug pt-1 sm:pt-0">
                  {item.title}
                </h3>
                <p className="text-[13px] sm:text-sm leading-relaxed text-fg-soft">
                  {item.body}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
