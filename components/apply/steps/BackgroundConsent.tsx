"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormDescription } from "@/components/ui/form";
import { ArrowRight, ShieldCheck } from "lucide-react";

const consentSchema = z.object({
    consentBackground: z.boolean().refine(val => val === true, "You must consent to proceed"),
    consentCredit: z.boolean().refine(val => val === true, "You must consent to proceed"),
});

export function BackgroundConsent({ onNext }: { onNext: () => void }) {
    const form = useForm<z.infer<typeof consentSchema>>({
        resolver: zodResolver(consentSchema),
        defaultValues: {
            consentBackground: false,
            consentCredit: false,
        },
    });

    function onSubmit(values: z.infer<typeof consentSchema>) {
        console.log(values);
        onNext();
    }

    return (
        <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h2 className="font-serif text-2xl font-bold text-brand-neutral mb-2">Background Check</h2>
            <p className="text-muted-foreground mb-8">We use a secure third-party service to verify your history. Your data is encrypted.</p>

            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex gap-3 mb-8">
                <ShieldCheck className="text-blue-600 shrink-0" />
                <p className="text-sm text-blue-800">
                    Rent Express adheres to strict Fair Housing standards. We do not discriminate based on race, color, religion, sex, disability, familial status, or national origin.
                </p>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="consentBackground"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 border rounded-md">
                                <FormControl>
                                    <Checkbox
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel className="text-base font-semibold">
                                        Criminal Background Check
                                    </FormLabel>
                                    <FormDescription>
                                        I authorize Rent Express to perform a criminal history check.
                                    </FormDescription>
                                </div>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="consentCredit"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 border rounded-md">
                                <FormControl>
                                    <Checkbox
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel className="text-base font-semibold">
                                        Credit Report Authorization
                                    </FormLabel>
                                    <FormDescription>
                                        I authorize Rent Express to obtain a soft credit report (does not affect score).
                                    </FormDescription>
                                </div>
                            </FormItem>
                        )}
                    />

                    <div className="pt-6">
                        <Button type="submit" size="lg" className="w-full md:w-auto min-w-[200px] bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold">
                            Review Application <ArrowRight size={18} className="ml-2" />
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}
