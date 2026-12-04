const STEPS = [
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
      className="scroll-mt-24 space-y-8"
    >
      <div className="max-w-xl space-y-1.5">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-fg">
          How renting works
        </h2>
        <p className="text-sm sm:text-[15px] text-fg-soft">
          Inspect the room in person first, then apply online when you are ready.
        </p>
      </div>

      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {STEPS.map((item) => (
          <li
            key={item.title}
            className="border-t border-edge-strong pt-5 space-y-2 min-w-0"
          >
            <span className="block text-xs font-bold tabular-nums text-brand-gold">
              {item.number}
            </span>
            <h3 className="text-base font-semibold tracking-[-0.01em] text-fg">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-fg-soft">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
