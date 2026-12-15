import { Check } from "lucide-react";

const steps = ["Service", "Vehicle", "Your Details", "Schedule", "Confirm"];

export default function ProgressSteps({ current = [], done = [] }) {
  return (
    <div className="flex items-center justify-between">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const isDone = done.includes(stepNum);
        const isActive = current.includes(stepNum);
        return (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-2">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors ${
                  isDone
                    ? "border-brand-blue bg-brand-blue text-white"
                    : isActive
                    ? "border-brand-red bg-brand-red text-white"
                    : "border-black/10 bg-white text-brand-muted"
                }`}
              >
                {isDone ? <Check className="h-4 w-4" /> : stepNum}
              </span>
              <span
                className={`hidden text-xs font-semibold sm:block ${
                  isActive ? "text-brand-red" : isDone ? "text-brand-blue" : "text-brand-muted"
                }`}
              >
                {label}
              </span>
            </div>
            {stepNum !== steps.length && (
              <span className={`mx-2 h-0.5 flex-1 ${isDone ? "bg-brand-blue" : "bg-black/10"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
