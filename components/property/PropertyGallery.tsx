import { Button } from "@/components/ui/button";
import { Grid, Heart, Share2, Box } from "lucide-react";

interface GalleryProps {
    images: string[];
}

export function PropertyGallery({ images }: GalleryProps) {
    return (
        <div className="w-full mb-8">
            {/* Breadcrumbs Placeholder */}
            <div className="text-xs uppercase tracking-wide text-muted-foreground mb-4 font-medium">
                Listings <span className="mx-2 text-gray-300">/</span> Downtown <span className="mx-2 text-gray-300">/</span> Luxury Loft
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[50vh] min-h-[400px]">
                {/* Main Large Image */}
                <div className="relative h-full rounded-l-xl overflow-hidden group">
                    <img
                        src={images[0]}
                        alt="Main Property View"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />

                    {/* 3D Walkthrough Button (Visual Match) */}
                    <Button variant="secondary" className="absolute bottom-6 left-6 gap-2 font-bold shadow-xl bg-white text-brand-neutral hover:bg-zinc-50 rounded-full px-6">
                        <Box size={18} /> Launch 3D Walkthrough
                    </Button>
                </div>

                {/* Right Column Stack */}
                <div className="hidden md:grid grid-rows-2 gap-4 h-full">
                    <div className="relative rounded-tr-xl overflow-hidden group">
                        <img src={images[1]} alt="Detail View 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="relative rounded-br-xl overflow-hidden group">
                        <img src={images[2]} alt="Detail View 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

                        <Button variant="secondary" className="absolute bottom-4 right-4 gap-2 font-bold shadow-lg" size="sm">
                            <Grid size={16} /> Show All Photos
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Actions (Visible mainly on small screens) */}
            <div className="flex justify-end gap-2 mt-4 md:hidden">
                <Button variant="outline" size="icon" className="rounded-full"><Share2 size={18} /></Button>
                <Button variant="outline" size="icon" className="rounded-full"><Heart size={18} /></Button>
            </div>
        </div>
    );
}
