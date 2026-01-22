import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getAdminProperties } from "@/app/actions/admin";

export default async function AdminPropertiesPage() {
    const properties = await getAdminProperties();

    return (
        <div className="min-h-screen bg-[#F5F7F8] font-sans flex">
            <AdminSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="max-w-[1200px] mx-auto">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="font-serif text-3xl font-bold text-brand-neutral mb-2">Properties</h1>
                            <p className="text-muted-foreground">Manage your property portfolio</p>
                        </div>
                        <Link href="/admin/properties/new">
                            <Button className="bg-brand-primary text-white font-bold h-12 uppercase tracking-widest gap-2 hover:bg-brand-primary/90">
                                <Plus size={18} />
                                Add Property
                            </Button>
                        </Link>
                    </div>

                    {/* Filters */}
                    <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm mb-6 flex gap-4">
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                            <Input placeholder="Search properties..." className="pl-9" />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-zinc-50 border-b border-zinc-200 text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                                <tr>
                                    <th className="p-4 pl-6">Property</th>
                                    <th className="p-4">Location</th>
                                    <th className="p-4">Price</th>
                                    <th className="p-4">Stats</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4 text-right pr-6">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                                {properties.map((property) => (
                                    <tr key={property.id} className="hover:bg-zinc-50/50 transition-colors group">
                                        <td className="p-4 pl-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-12 bg-zinc-100 rounded-md overflow-hidden relative border border-zinc-200">
                                                    {property.images && property.images[0] ? (
                                                        <Image src={property.images[0]} alt={property.title} fill className="object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-zinc-300">Img</div>
                                                    )}
                                                </div>
                                                <span className="font-bold text-brand-neutral">{property.title}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-brand-primary font-medium">{property.city}</td>
                                        <td className="p-4 font-mono text-zinc-600">${property.price.toLocaleString()}</td>
                                        <td className="p-4 text-muted-foreground">
                                            {property.beds}bd / {property.baths}ba • {property.sqft} sqft
                                        </td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wide
                                                ${property.status === 'occupied' ? 'bg-blue-100 text-blue-800' :
                                                    property.status === 'maintenance' ? 'bg-red-100 text-red-800' :
                                                        'bg-green-100 text-green-800'}`}>
                                                {property.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right pr-6">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-brand-primary">
                                                    <Edit size={16} />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {properties.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="p-12 text-center text-muted-foreground">
                                            No properties found. Click "Add Property" to get started.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
