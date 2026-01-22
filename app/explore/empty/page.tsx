import { FilterBar } from "@/components/explore/FilterBar";
import { Button } from "@/components/ui/button";
import { SearchX } from "lucide-react";
import Link from "next/link";

export default function ExploreEmptyPage() {
    return (
        <div className="min-h-screen bg-[#FAFAF5]">
            {/* Reusing FilterBar for context */}
            <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border/40 py-4 px-6">
                <FilterBar />
            </div>

            <main className="container mx-auto px-4 pt-20 flex flex-col items-center justify-center text-center">
                <div className="bg-white p-12 rounded-full mb-6 shadow-sm">
                    <SearchX size={64} className="text-muted-foreground/30" />
                </div>

                <h1 className="font-serif text-3xl font-bold text-brand-neutral mb-2">No properties found</h1>
                <p className="text-muted-foreground max-w-md mb-8">
                    We couldn't find any properties matching your current filters. Try adjusting your price range or location.
                </p>

                <div className="flex gap-4">
                    <Button variant="outline" className="font-bold border-zinc-300 h-10">
                        Adjust Filters
                    </Button>
                    <Link href="/explore">
                        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white font-bold h-10">
                            Clear All Filters
                        </Button>
                    </Link>
                </div>
            </main>
        </div>
    );
}
