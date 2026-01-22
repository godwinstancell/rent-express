"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowRight, UploadCloud } from "lucide-react";

const incomeSchema = z.object({
    employer: z.string().min(2, "Employer name is required"),
    jobTitle: z.string().min(2, "Job title is required"),
    monthlyIncome: z.string().min(1, "Monthly income is required"),
    paystubs: z.any().optional(), // File upload placeholder
});

export function IncomeForm({ onNext }: { onNext: () => void }) {
    const form = useForm<z.infer<typeof incomeSchema>>({
        resolver: zodResolver(incomeSchema),
        defaultValues: {
            employer: "",
            jobTitle: "",
            monthlyIncome: "",
        },
    });

    function onSubmit(values: z.infer<typeof incomeSchema>) {
        console.log(values);
        onNext();
    }

    return (
        <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h2 className="font-serif text-2xl font-bold text-brand-neutral mb-2">Employment & Income</h2>
            <p className="text-muted-foreground mb-8">We verify your income to ensure you meet the 2.5x rent requirement.</p>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                            control={form.control}
                            name="employer"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Current Employer</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Acme Corp" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="jobTitle"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Job Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Software Engineer" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="monthlyIncome"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Gross Monthly Income ($)</FormLabel>
                                <FormControl>
                                    <Input placeholder="5000" type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                        <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                            <UploadCloud className="text-gray-400" />
                        </div>
                        <h4 className="font-semibold text-sm mb-1">Upload Paystubs (Optional)</h4>
                        <p className="text-xs text-muted-foreground">Drag and drop or click to upload PDF/JPG</p>
                    </div>

                    <div className="pt-6">
                        <Button type="submit" size="lg" className="w-full md:w-auto min-w-[200px] bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold">
                            Continue to Background Check <ArrowRight size={18} className="ml-2" />
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}
