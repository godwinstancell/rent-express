import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Square, MapPin, Wifi, Car, PawPrint, Thermometer, Box, Share2 } from "lucide-react";

interface PropertyDetailsProps {

    title: string;
    address: string;
    beds: number;
    baths: number;
    sqft: number;
    description?: string;
    amenities?: Record<string, any>;
}

export function PropertyDetails({ title, address, beds, baths, sqft, description, amenities }: PropertyDetailsProps) {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Info */}
            <div>
                <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200"> Verified Listing </Badge>
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200"> 3D Tour Available </Badge>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200"> No Fee </Badge>
                </div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-neutral mb-2">{title}</h1>
                <div className="flex items-center text-muted-foreground text-lg mb-6">
                    <MapPin size={20} className="mr-2 text-brand-primary" />
                    {address}
                </div>

                <div className="flex gap-8 py-6 border-y border-border/50">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-brand-neutral font-bold text-2xl">
                            <Bed size={24} className="text-brand-secondary" /> {beds}
                        </div>
                        <span className="text-sm text-muted-foreground">Bedrooms</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-brand-neutral font-bold text-2xl">
                            <Bath size={24} className="text-brand-secondary" /> {baths}
                        </div>
                        <span className="text-sm text-muted-foreground">Bathrooms</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-brand-neutral font-bold text-2xl">
                            <Square size={24} className="text-brand-secondary" /> {sqft.toLocaleString()}
                        </div>
                        <span className="text-sm text-muted-foreground">Square Feet</span>
                    </div>
                </div>
            </div>

            {/* Description */}
            <div className="prose prose-neutral dark:prose-invert max-w-none">
                <h2 className="font-serif text-2xl font-bold mb-4">About this home</h2>
                <p className="text-muted-foreground leading-relaxed">
                    {description || "Experience the pinnacle of modern living. This architecturally stunning residence features floor-to-ceiling windows that flood the space with natural light, offering panoramic views."}
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                    Located in a prime neighborhood, you are steps away from the city's best dining, shopping, and entertainment.
                </p>
            </div>

            {/* Amenities */}
            <div>
                <h2 className="font-serif text-2xl font-bold mb-6">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                    <div className="flex items-center gap-3 text-brand-neutral/80">
                        <Wifi className="text-brand-primary" size={20} />
                        <span>High-Speed Internet</span>
                    </div>
                    <div className="flex items-center gap-3 text-brand-neutral/80">
                        <Car className="text-brand-primary" size={20} />
                        <span>Parking Available</span>
                    </div>
                    <div className="flex items-center gap-3 text-brand-neutral/80">
                        <PawPrint className="text-brand-primary" size={20} />
                        <span>Pet Friendly</span>
                    </div>
                    <div className="flex items-center gap-3 text-brand-neutral/80">
                        <Thermometer className="text-brand-primary" size={20} />
                        <span>Central A/C</span>
                    </div>
                    <div className="flex items-center gap-3 text-brand-neutral/80">
                        <Box className="text-brand-primary" size={20} />
                        <span>Package Services</span>
                    </div>
                    <div className="flex items-center gap-3 text-brand-neutral/80">
                        <Share2 className="text-brand-primary" size={20} />
                        <span>Communal Spaces</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
