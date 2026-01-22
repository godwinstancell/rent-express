import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, ArrowRight, Heart } from "lucide-react";

interface PropertyProps {
    id: string;
    title: string;
    price: string;
    location: string;
    beds: number;
    baths: number;
    sqft: number;
    imageUrl: string;
    featured?: boolean;
}

export function PropertyCard({ property }: { property: PropertyProps }) {
    return (
        <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-border/50 bg-white dark:bg-zinc-900 rounded-xl">
            <div className="relative h-64 overflow-hidden">
                <img
                    src={property.imageUrl}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <Badge className="absolute top-4 right-4 bg-green-500 hover:bg-green-600 text-white border-green-400 uppercase tracking-wider text-[10px] font-bold py-1.5 px-3 shadow-sm">
                    Virtual Tour Available
                </Badge>

                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="text-brand-neutral font-serif text-2xl font-bold">{property.price}<span className="text-sm font-sans font-normal text-muted-foreground">/mo</span></h3>
                        <h4 className="font-bold text-base text-zinc-900 mt-1">{property.title}</h4>
                    </div>
                    <button className="text-muted-foreground hover:text-red-500 transition-colors">
                        <Heart size={20} />
                    </button>
                </div>

                <p className="text-muted-foreground text-sm mb-6">
                    {property.location}
                </p>

                <div className="flex items-center gap-6 text-sm text-brand-neutral/80 hidden">
                    {/* Icons hidden in Ref 2 Card View, usually just buttons are prominent, but keeping hidden for data availability if needed later */}
                </div>
            </CardContent>

            <CardFooter className="p-6 pt-0 grid grid-cols-2 gap-3">
                <Button className="w-full bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold h-11 shadow-sm shadow-brand-secondary/20">
                    Rent Now
                </Button>
                <Button variant="outline" className="w-full border-zinc-200 text-brand-neutral font-bold h-11 hover:bg-zinc-50">
                    Details
                </Button>
            </CardFooter>
        </Card>
    );
}
