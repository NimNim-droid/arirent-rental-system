import { Card } from "@/components/ui/card";

interface UnitRentalStepsProps {
  unitLabel: string;
}

/**
 * Compact 3-step summary clarifying Visit vs Apply without repeating move-in pricing.
 */
export function UnitRentalSteps({ unitLabel }: UnitRentalStepsProps) {
  const steps = [
    {
      num: "01",
      title: "Book a free visit",
      detail: "Inspect the unit in person with management—no account or commitment required.",
    },
    {
      num: "02",
      title: `Apply online for ${unitLabel}`,
      detail: "Creates your resident account and holds the unit while your application is reviewed.",
    },
    {
      num: "03",
      title: "Settle move-in fees after approval",
      detail: "Advance rent and deposit are payable only once management approves your lease.",
    },
  ];

  return (
    <Card className="p-5 sm:p-6 space-y-3.5">
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">How renting works</h2>

      <ol className="divide-y divide-edge border-t border-edge">
        {steps.map((step) => (
          <li key={step.num} className="flex items-baseline gap-3 py-3 first:pt-3 last:pb-0">
            <span className="text-xs font-semibold text-muted tabular-nums shrink-0">
              {step.num}
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-fg leading-snug">{step.title}</p>
              <p className="text-xs text-muted mt-0.5 leading-relaxed">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}
