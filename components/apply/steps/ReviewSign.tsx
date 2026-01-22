"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, PenTool, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function ReviewSign({ onNext }: { onNext: () => void }) {
    const [signed, setSigned] = useState(false);
    const [agreed, setAgreed] = useState(false);

    const handleSign = () => {
        if (!signed || !agreed) {
            toast.error("Please agree to the terms and sign the document.");
            return;
        }
        // Simulate submission
        toast.success("Application submitted successfully!");
        onNext();
    };

    return (
        <div className="animate-in fade-in slide-in-from-right-8 duration-500 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="font-serif text-2xl font-bold text-brand-neutral">Lease Agreement</h2>
                    <p className="text-muted-foreground">Please review the lease terms carefully before signing.</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-zinc-100 px-3 py-1 rounded-full">
                    <Lock size={12} />
                    Secure Document
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Lease Document View */}
                <div className="lg:col-span-2 border rounded-xl overflow-hidden shadow-sm bg-white">
                    <div className="bg-zinc-50 border-b px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                        Official Residential Lease
                    </div>
                    <ScrollArea className="h-[500px] w-full p-8 text-sm leading-relaxed text-zinc-700">
                        <div className="space-y-6 font-serif">
                            <h3 className="text-center text-xl font-bold mb-8 uppercase tracking-widest border-b pb-4">Residential Lease Agreement</h3>

                            <p>This Lease Agreement (the "Agreement") is made and entered into on this day by and between <strong>Rent Express Property Management</strong> ("Landlord") and <strong>Jane Doe</strong> ("Tenant").</p>

                            <h4 className="font-bold uppercase text-xs tracking-widest mt-6 mb-2">1. Premises</h4>
                            <p>Landlord agrees to lease to Tenant and Tenant agrees to lease from Landlord, the premises located at <strong>The Glass House, Unit 402, New York, NY</strong> (the "Premises").</p>

                            <h4 className="font-bold uppercase text-xs tracking-widest mt-6 mb-2">2. Term</h4>
                            <p>The term of this Lease shall be for a period of <strong>12 Months</strong>, commencing on <strong>June 1, 2024</strong> and ending on <strong>May 31, 2025</strong>.</p>

                            <h4 className="font-bold uppercase text-xs tracking-widest mt-6 mb-2">3. Rent</h4>
                            <p>Tenant agrees to pay Landlord as base rent the sum of <strong>$3,200.00</strong> per month, due and payable on the 1st day of each month.</p>

                            <h4 className="font-bold uppercase text-xs tracking-widest mt-6 mb-2">4. Security Deposit</h4>
                            <p>On execution of this Lease, Tenant deposits with Landlord <strong>$3,200.00</strong> as security for the faithful performance by Tenant of the terms of this Lease.</p>

                            <h4 className="font-bold uppercase text-xs tracking-widest mt-6 mb-2">5. Use of Premises</h4>
                            <p>The Premises shall be used and occupied by Tenant and Tenant's immediate family exclusively as a private single-family residence, and no part of the Premises shall be used at any time during the term of this Lease by Tenant for the purpose of carrying on any business, profession, or trade.</p>

                            <h4 className="font-bold uppercase text-xs tracking-widest mt-6 mb-2">6. Default</h4>
                            <p>If Tenant fails to pay rent when due and the default continues for 3 days thereafter, Landlord may, at Landlord's option, declare the entire balance of rent payable hereunder to be immediately due and payable and may exercise any and all rights and remedies available to Landlord at law or in equity.</p>

                            <div className="mt-12 pt-12 border-t">
                                <p className="text-xs text-muted-foreground italic">End of Document Preview</p>
                            </div>
                        </div>
                    </ScrollArea>
                </div>

                {/* Signing Controls */}
                <div className="space-y-6">
                    <div className="bg-brand-accent/10 p-6 rounded-xl border border-brand-accent/20">
                        <h3 className="font-bold text-brand-neutral mb-2">Action Required</h3>
                        <p className="text-sm text-muted-foreground mb-4">Please acknowledge and sign to complete your application.</p>

                        <div className="flex items-start space-x-3 mb-6">
                            <Checkbox
                                id="terms"
                                checked={agreed}
                                onCheckedChange={(c) => setAgreed(!!c)}
                                className="mt-1 data-[state=checked]:bg-brand-primary"
                            />
                            <div className="grid gap-1.5 leading-none">
                                <label
                                    htmlFor="terms"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    I have read and agree to the terms
                                </label>
                                <p className="text-xs text-muted-foreground">
                                    By checking this box, you agree to the Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        </div>

                        <Separator className="bg-brand-accent/30 my-6" />

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Digital Signature</label>
                            <div
                                className={`relative h-32 border-2 border-dashed rounded-lg flex flex-col items-center justify-center p-4 transition-all cursor-pointer ${signed ? 'bg-white border-brand-primary' : 'bg-white/50 border-zinc-300 hover:border-brand-primary/50'}`}
                                onClick={() => agreed && setSigned(!signed)}
                            >
                                {signed ? (
                                    <div className="text-center animate-in zoom-in duration-300">
                                        <p className="font-serif italic text-3xl text-brand-primary mb-1">Jane Doe</p>
                                        <div className="flex items-center justify-center gap-1 text-[10px] text-green-600 font-bold uppercase tracking-widest">
                                            <CheckCircle2 size={10} />
                                            Verified Signature
                                        </div>
                                        <p className="text-[9px] text-muted-foreground mt-2">Signed: {new Date().toLocaleDateString()}</p>
                                    </div>
                                ) : (
                                    <div className={`text-center transition-opacity ${!agreed ? 'opacity-50' : 'opacity-100'}`}>
                                        <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center mx-auto mb-2 text-muted-foreground">
                                            <PenTool size={18} />
                                        </div>
                                        <p className="text-sm font-medium text-muted-foreground">Click to Sign</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <Button
                            onClick={handleSign}
                            disabled={!signed || !agreed}
                            size="lg"
                            className="w-full mt-6 bg-brand-primary hover:bg-brand-primary/90 text-white font-bold h-14 text-sm uppercase tracking-widest shadow-md"
                        >
                            Complete Application
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
