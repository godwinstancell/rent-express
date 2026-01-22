"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Upload, Camera, AlertCircle } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

const formSchema = z.object({
    category: z.string().min(1, {
        message: "Please select an issue category.",
    }),
    urgency: z.string().min(1, {
        message: "Please select an urgency level.",
    }),
    location: z.string().min(2, {
        message: "Location/Room is required.",
    }),
    description: z.string().min(10, {
        message: "Please provide a detailed description (at least 10 characters).",
    }),
    access_instruction: z.string().optional(),
    call_permission: z.boolean().default(false).optional(),
})

import { createMaintenanceTicket } from "@/app/actions/maintenance"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function MaintenanceForm() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            location: "",
            description: "",
            access_instruction: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true)
        const formData = new FormData()
        formData.append("category", values.category)
        formData.append("urgency", values.urgency)
        formData.append("location", values.location)
        formData.append("description", values.description)
        if (values.access_instruction) formData.append("access_instruction", values.access_instruction)

        // Note: Real file upload handling would go here, appending 'images' to formData
        // e.g. files.forEach(file => formData.append('images', file))

        const result = await createMaintenanceTicket(formData)
        setIsLoading(false)

        if (result?.error) {
            alert(`Error: ${result.error}`)
        } else {
            alert("Maintenance request submitted successfully!")
            router.push("/dashboard")
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Issue Category</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="h-12 bg-white">
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="plumbing">Plumbing</SelectItem>
                                        <SelectItem value="electrical">Electrical</SelectItem>
                                        <SelectItem value="hvac">Heating & Cooling</SelectItem>
                                        <SelectItem value="appliance">Appliance</SelectItem>
                                        <SelectItem value="doors_locks">Doors & Locks</SelectItem>
                                        <SelectItem value="general">General / Other</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="urgency"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Urgency</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="h-12 bg-white">
                                            <SelectValue placeholder="Select urgency" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="low">Low (Cosmetic/Minor)</SelectItem>
                                        <SelectItem value="medium">Medium (Affects Comfort)</SelectItem>
                                        <SelectItem value="high">High (Urgent Repair)</SelectItem>
                                        <SelectItem value="emergency">Emergency (Safety Hazard)</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Location / Room</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Master Bathroom, Kitchen Sink" className="h-12 bg-white" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description of Issue</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Please describe the issue in detail..."
                                    className="min-h-[120px] bg-white"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Photo Upload Mock */}
                <div className="space-y-3">
                    <FormLabel>Photos (Optional)</FormLabel>
                    <div className="border-2 border-dashed border-zinc-200 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-zinc-50 transition-colors cursor-pointer bg-white/50">
                        <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center mb-3 text-brand-primary">
                            <Camera size={24} />
                        </div>
                        <h4 className="font-semibold text-sm text-brand-neutral">Upload Photos</h4>
                        <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                            Drag and drop up to 3 photos here, or click to browse. Photos help us assess the issue faster.
                        </p>
                        <Button type="button" variant="outline" size="sm" className="mt-4 h-8 text-xs">
                            Choose Files
                        </Button>
                    </div>
                </div>

                <FormField
                    control={form.control}
                    name="access_instruction"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Access Instructions / Pets</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Gate code is 1234, Dog is in the crate" className="h-12 bg-white" {...field} />
                            </FormControl>
                            <FormDescription>
                                Providing entry details helps technicians resolve issues faster if you aren't home.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="bg-brand-accent/20 p-4 rounded-md flex items-start gap-3 text-brand-neutral text-sm">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <p>
                        By submitting this request, you authorize maintenance personnel to enter your unit during business hours (9am - 5pm) to address the issue, unless specified otherwise.
                    </p>
                </div>

                <div className="pt-4 flex gap-4">
                    <Button type="submit" disabled={isLoading} className="flex-1 h-14 text-base bg-brand-primary hover:bg-brand-primary/90 font-bold uppercase tracking-widest shadow-md">
                        {isLoading ? "Submitting..." : "Submit Request"}
                    </Button>
                </div>
            </form>
        </Form>
    )
}
