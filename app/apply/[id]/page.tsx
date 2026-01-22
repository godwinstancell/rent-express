"use client";


import { submitApplication } from "@/app/actions/application";
import { useState } from "react";
import { ApplicationSteps } from "@/components/apply/nodes/ApplicationSteps";
import { IdentityForm } from "@/components/apply/steps/IdentityForm";
import { IncomeForm } from "@/components/apply/steps/IncomeForm";
import { BackgroundConsent } from "@/components/apply/steps/BackgroundConsent";
import { ReviewSign } from "@/components/apply/steps/ReviewSign";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Hexagon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
    params: { id: string };
}

export default function ApplyPage({ params }: PageProps) {
    const [currentStep, setCurrentStep] = useState(1);
    const [complete, setComplete] = useState(false);

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
    // const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));



    const handleFinalSubmit = async () => {
        const formData = new FormData();
        // In a real implementation this would gather data from all steps
        // For this demo we are just submitting the property ID
        formData.append("propertyId", params.id);
        formData.append("annualIncome", "100000"); // Mock data for now as we didn't store state globally

        const result = await submitApplication(formData);

        if (result?.error) {
            alert("Error submitting application: " + result.error);
            return;
        }
        setComplete(true);
    };

    if (complete) {
        // ... same success state ...
        return (
            <main className="min-h-screen bg-brand-cream/30 flex items-center justify-center font-sans p-4">
                <div className="max-w-md w-full bg-white p-12 rounded-xl shadow-xl text-center border border-zinc-100">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h1 className="font-serif text-3xl font-bold text-brand-neutral mb-2">Application Submitted!</h1>
                    <p className="text-muted-foreground mb-8">
                        We've received your application. The landlord typically responds within 24 hours. Check your dashboard for updates.
                    </p>
                    <Link href="/explore">
                        <Button className="w-full bg-brand-secondary text-white font-bold h-12 uppercase tracking-widest">Return to Browse</Button>
                    </Link>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-brand-cream/30 font-sans flex flex-col">
            {/* Simple Header matching Ref #4 */}
            <header className="bg-white border-b border-zinc-100 py-4 px-8 flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-2 text-brand-primary">
                    <Hexagon fill="currentColor" className="text-brand-primary" size={24} />
                    <span className="font-serif text-xl font-bold text-brand-neutral tracking-tight">Rent Express</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                    Lease Application Wizard
                </div>
            </header>

            <div className="flex-1 flex flex-col items-center py-12 px-4">

                {/* Steps Indicator */}
                <div className="w-full max-w-4xl mb-12">
                    <ApplicationSteps currentStep={currentStep} />
                </div>

                {/* Main Form Card - Centered, White */}
                <div className="w-full max-w-[700px] bg-white rounded-2xl shadow-xl shadow-brand-neutral/5 border border-white p-8 md:p-12 min-h-[600px] flex flex-col relative">

                    {/* Steps Content */}
                    <div className="flex-1">
                        {currentStep === 1 && <IdentityForm onNext={nextStep} />}
                        {currentStep === 2 && <IncomeForm onNext={nextStep} />}
                        {currentStep === 3 && <BackgroundConsent onNext={nextStep} />}
                        {currentStep === 4 && <ReviewSign onNext={handleFinalSubmit} />}
                    </div>

                </div>

                {/* Footer Navigation (if outside card, or keep inside components) */}
                <div className="w-full max-w-[700px] mt-8 flex justify-between items-center px-4">
                    <button className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-brand-primary transition-colors cursor-pointer">
                        Back
                    </button>
                    {/* Forward button is largely handled by specific forms, but could be global here */}
                </div>
            </div>
        </main>
    );
}
