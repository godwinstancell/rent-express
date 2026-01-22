"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { UploadCloud, FileImage } from "lucide-react";

const formSchema = z.object({
    fullName: z.string().min(2, "Full Legal Name is required"),
    dob: z.string().min(1, "Date of birth is required"),
    ssn: z.string().min(4, "Last 4 of SSN required"),
    consent: z.boolean().refine(val => val === true, "You must consent to verify identity"),
});

export function IdentityForm({ onNext }: { onNext: () => void }) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: "",
            dob: "",
            ssn: "",
            consent: false,
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        onNext();
    }

    return (
        <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h2 className="font-serif text-3xl font-bold text-center text-brand-neutral mb-2">Identity Verification</h2>
            <p className="text-center text-muted-foreground mb-10 max-w-sm mx-auto">Please provide your legal credentials to proceed with your application.</p>

            {/* Upload Box Matching Ref #4 */}
            <div className="mb-10">
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-2 block">Upload Government ID</span>
                <div className="border-2 border-dashed border-gray-200 rounded-xl h-48 flex flex-col items-center justify-center bg-zinc-50/50 hover:bg-zinc-50 hover:border-brand-primary/30 transition-all cursor-pointer group">
                    <div className="w-12 h-12 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <FileImage className="text-brand-primary" size={20} />
                    </div>
                    <h4 className="font-bold text-brand-neutral text-sm mb-1">Click to upload or drag and drop</h4>
                    <p className="text-xs text-muted-foreground">PDF, PNG or JPG (max. 10MB)</p>
                </div>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                    <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input placeholder="Full Legal Name" className="h-12 bg-zinc-50/50 border-zinc-200" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="dob"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input placeholder="Date of Birth (MM/DD/YYYY)" className="h-12 bg-zinc-50/50 border-zinc-200" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="ssn"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input placeholder="SSN" className="h-12 bg-zinc-50/50 border-zinc-200" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="consent"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center space-x-3 space-y-0 mt-4">
                                <FormControl>
                                    <Checkbox
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                                <div className="leading-none text-muted-foreground text-xs">
                                    I authorize Rent Express to verify my identity and perform a preliminary credit check in accordance with our Privacy Policy.
                                </div>
                            </FormItem>
                        )}
                    />

                    <div className="pt-6 flex justify-end">
                        <Button type="submit" className="w-[160px] bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold h-12 uppercase tracking-widest text-xs shadow-lg shadow-brand-secondary/20">
                            Continue
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}
