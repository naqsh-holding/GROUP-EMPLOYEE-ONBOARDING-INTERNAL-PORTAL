"use client";

import { Check } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "cn";

export function OnboardingRail({
  stepCount,
  currentStep,
  completedSteps,
  pending,
  onSelect,
  progressLabel,
}: {
  stepCount: number;
  currentStep: number;
  completedSteps: number[];
  pending?: boolean;
  onSelect: (step: number) => void;
  progressLabel: string;
}) {
  return (
    <aside className="flex h-full w-[4.5rem] shrink-0 flex-col overflow-hidden border-e border-border bg-[#f4f4f5] sm:w-20">
      <div className="flex shrink-0 items-center justify-center px-3 py-5">
        <Logo markOnly tone="black" />
      </div>
      <ol
        className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-hidden px-3 py-4"
        aria-label={progressLabel}
      >
        {Array.from({ length: stepCount }, (_, index) => {
          const completed = completedSteps.includes(index) && index !== currentStep;
          const active = index === currentStep;
          const reachable = index <= currentStep || completedSteps.includes(index);

          return (
            <li key={index}>
              <button
                type="button"
                disabled={!reachable || pending}
                onClick={() => reachable && onSelect(index)}
                aria-current={active ? "step" : undefined}
                aria-label={`${index + 1}`}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full text-sm font-medium transition-colors",
                  completed && "bg-[#141414] text-white",
                  active &&
                    "border-[1.5px] border-[#141414] bg-white text-[#141414]",
                  !completed &&
                    !active &&
                    "border border-[#d4d4d8] bg-transparent text-[#a1a1aa]",
                  !reachable && "opacity-40",
                )}
              >
                {completed ? <Check className="size-4" strokeWidth={2.5} /> : index + 1}
              </button>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
