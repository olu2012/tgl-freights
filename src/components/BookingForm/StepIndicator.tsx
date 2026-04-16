interface Props {
  currentStep: number;
  totalSteps: number;
}

const STEP_LABELS = ["Sender", "Receiver", "Shipment", "Review & Pay"];

export default function StepIndicator({ currentStep, totalSteps }: Props) {
  return (
    <div className="flex items-center justify-between mb-8">
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1;
        const isCompleted = step < currentStep;
        const isActive = step === currentStep;

        return (
          <div key={step} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  isCompleted
                    ? "bg-[#00c853] text-white"
                    : isActive
                    ? "bg-[#00c853] text-white ring-4 ring-[#00c853]/20"
                    : "bg-[#1e2537] text-[#6b7fa3] border border-white/10"
                }`}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step
                )}
              </div>
              <span
                className={`text-xs mt-1 font-medium hidden sm:block ${
                  isActive ? "text-[#00c853]" : isCompleted ? "text-[#f0f4ff]" : "text-[#6b7fa3]"
                }`}
              >
                {STEP_LABELS[i]}
              </span>
            </div>

            {i < totalSteps - 1 && (
              <div
                className={`flex-1 h-px mx-2 transition-colors ${
                  isCompleted ? "bg-[#00c853]" : "bg-white/10"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
