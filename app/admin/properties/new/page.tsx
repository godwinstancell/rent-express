'use client'

import { createProperty } from "@/app/actions/admin"
import { AdminSidebar } from "@/components/admin/AdminSidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Upload, Loader2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function NewPropertyPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [preview, setPreview] = useState<string | null>(null)

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsLoading(true)

        const formData = new FormData(event.currentTarget)
        const result = await createProperty(formData)

        if (result?.error) {
            alert(result.error)
            setIsLoading(false)
        } else {
            router.push('/admin/properties')
        }
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const url = URL.createObjectURL(file)
            setPreview(url)
        }
    }

    return (
        <div className="min-h-screen bg-[#F5F7F8] font-sans flex text-brand-neutral">
            <AdminSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="max-w-3xl mx-auto">
                    <Link href="/admin/properties" className="inline-flex items-center text-sm text-muted-foreground hover:text-brand-primary mb-6 transition-colors">
                        <ArrowLeft size={16} className="mr-2" />
                        Back to Properties
                    </Link>

                    <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
                        <div className="border-b border-zinc-100 p-6 bg-zinc-50/50">
                            <h1 className="font-serif text-2xl font-bold">Add New Property</h1>
                            <p className="text-muted-foreground text-sm">Fill in the details below to list a new unit.</p>
                        </div>

                        <form onSubmit={onSubmit} className="p-8 space-y-8">

                            {/* Basic Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="title">Property Title</Label>
                                    <Input id="title" name="title" placeholder="e.g. Modern Loft in Downtown" required className="bg-white" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="address">Full Address</Label>
                                    <Input id="address" name="address" placeholder="123 Main St, Apt 4B" required className="bg-white" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="city">City / Neighborhood</Label>
                                    <Input id="city" name="city" placeholder="New York" required className="bg-white" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="price">Monthly Rent ($)</Label>
                                    <Input id="price" name="price" type="number" placeholder="2500" required className="bg-white" />
                                </div>
                            </div>

                            {/* Details */}
                            <div className="grid grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="beds">Bedrooms</Label>
                                    <Input id="beds" name="beds" type="number" step="0.5" placeholder="2" required className="bg-white" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="baths">Bathrooms</Label>
                                    <Input id="baths" name="baths" type="number" step="0.5" placeholder="2" required className="bg-white" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="sqft">Square Feet</Label>
                                    <Input id="sqft" name="sqft" type="number" placeholder="1100" required className="bg-white" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea id="description" name="description" placeholder="Describe fees, features, and vibe..." required className="min-h-[120px] bg-white" />
                            </div>

                            {/* Image Upload */}
                            <div className="space-y-2">
                                <Label>Main Image</Label>
                                <div className="border-2 border-dashed border-zinc-200 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-zinc-50 transition-colors relative bg-white">
                                    {preview ? (
                                        <div className="relative w-full h-48">
                                            <Image src={preview} alt="Preview" fill className="object-contain" />
                                            <button
                                                type="button"
                                                onClick={() => setPreview(null)}
                                                className="absolute top-0 right-0 bg-white p-1 rounded-full shadow border"
                                            >
                                                <Upload size={14} />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center mb-3 text-brand-primary">
                                                <Upload size={24} />
                                            </div>
                                            <p className="text-sm font-medium mb-1">Click to upload image</p>
                                            <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
                                        </>
                                    )}
                                    <input
                                        type="file"
                                        name="image"
                                        accept="image/*"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        onChange={handleImageChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="pt-4 border-t border-zinc-100 flex justify-end gap-3">
                                <Link href="/admin/properties">
                                    <Button variant="outline" type="button">Cancel</Button>
                                </Link>
                                <Button type="submit" disabled={isLoading} className="bg-brand-primary text-white min-w-[140px]">
                                    {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : "Create Listing"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    )
}
