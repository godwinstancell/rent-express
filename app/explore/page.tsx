import { FilterBar } from "@/components/explore/FilterBar";
import { PropertyCard } from "@/components/explore/PropertyCard";
import { Layers, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProperties } from "@/app/actions/properties";

export default async function ExplorePage() {
    const properties = await getProperties();

    return (
        <div className="flex flex-col min-h-screen pt-4">
            <FilterBar />
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden h-[calc(100vh-140px)]">
                {/* Map Side (Left) - VISUAL MOCK MATCHING REFERENCE #2 */}
                <div className="relative bg-zinc-200 dark:bg-zinc-800 border-r border-zinc-200 dark:border-zinc-800 hidden lg:block">
                    <img
                        src="https://media.architecturaldigest.com/photos/571e97ce818277135ff91628/master/pass/chicago-guide-map.jpg"
                        alt="Map View"
                        className="w-full h-full object-cover opacity-80 mix-blend-multiply grayscale-[20%]"
                    />

                    {/* Map Controls Overlay */}
                    <div className="absolute bottom-8 left-8 flex flex-col gap-2">
                        <div className="flex flex-col bg-white rounded-lg shadow-lg border border-zinc-200 overflow-hidden">
                            <button className="p-3 hover:bg-zinc-50 border-b border-zinc-100 transition-colors">
                                <Plus size={20} className="text-zinc-700" />
                            </button>
                            <button className="p-3 hover:bg-zinc-50 transition-colors">
                                <Minus size={20} className="text-zinc-700" />
                            </button>
                        </div>
                    </div>

                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                        <Button variant="secondary" className="shadow-lg bg-white hover:bg-zinc-50 text-zinc-800 font-semibold gap-2 border border-zinc-200 px-6 rounded-full">
                            <Layers size={18} /> Satellite View
                        </Button>
                    </div>
                </div>

                {/* Listings Side (Right) */}
                <div className="h-full overflow-y-auto p-4 md:p-6 lg:p-8 bg-zinc-50 dark:bg-zinc-950">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="font-serif text-2xl font-bold text-brand-neutral">
                            {properties.length} Listings Found
                        </h1>
                        <span className="text-sm text-muted-foreground hidden md:inline-block">Sorted by: Recommended</span>
                    </div>
                    {properties.length === 0 ? (
                        <div className="text-center py-20 text-muted-foreground">
                            No properties found. Try adjusting your filters.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
                            {properties.map((prop) => (
                                <PropertyCard key={prop.id} property={prop} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
