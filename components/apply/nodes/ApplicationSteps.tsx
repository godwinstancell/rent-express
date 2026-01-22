import { cn } from "@/lib/utils";

interface StepsProps {
    currentStep: number;
}

const steps = [
    { id: 1, label: "IDENTITY" },
    { id: 2, label: "INCOME" },
    { id: 3, label: "SCREENING" },
    { id: 4, label: "SIGN" },
];

export function ApplicationSteps({ currentStep }: StepsProps) {
    return (
        <div className="w-full flex justify-between items-center relative mb-8 px-8">
            {/* Line Background */}
            <div className="absolute left-0 right-0 top-6 h-[1px] bg-zinc-200 -z-10 mx-12"></div>

            {steps.map((step) => {
                const isActive = step.id === currentStep;
                const isCompleted = step.id < currentStep;

                return (
                    <div key={step.id} className="flex flex-col items-center gap-3 bg-transparent">
                        <div className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 border-[3px] z-10 bg-white",
                            isActive ? "border-brand-primary text-brand-primary shadow-xl scale-110" :
                                isCompleted ? "border-brand-primary bg-brand-primary text-white" : "border-zinc-200 text-zinc-300"
                        )}>
                            {step.id}
                        </div>
                        <span className={cn(
                            "text-[10px] font-bold uppercase tracking-widest",
                            isActive || isCompleted ? "text-brand-primary" : "text-zinc-300"
                        )}>
                            {step.label}
                        </span>
                    </div>
                )
            })}
        </div>
    );
}
