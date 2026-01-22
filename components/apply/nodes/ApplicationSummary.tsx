import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Bed, Bath, Square } from "lucide-react";

export function ApplicationSummary() {
    return (
        <Card className="bg-brand-cream/50 border-none shadow-none sticky top-24">
            <CardHeader>
                <CardTitle className="font-serif text-xl">Property Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="rounded-lg overflow-hidden h-40 w-full mb-4">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8JZ5okWQvlhtTGvPBKaPO5Ouh6fPSSUmy3OKJ0m-N8bpb7pGPLqntrEFS99S-WM5GkUyEUnVKwLd1La71Fn9DeIOsQomyQhmU8L2A5LzmjXU2EfKSHZP32qgKJ4ePyw6XMHbmDy6yL6BHPDv5GTiohaBYwt5TcTYZ_-XZYmPzr6PMxq248Xo1-4iy-4AGui-YeRod6os5bN_BcicDr_0bOzogV3iuuRRLLzCQ0qYnxMSyrVeojOJCh82DI9snPWGH5MPrNx5APWQ4"
                        className="w-full h-full object-cover"
                        alt="Property Thumbnail"
                    />
                </div>

                <div className="space-y-2">
                    <h3 className="font-bold text-lg text-brand-neutral">The Glass House</h3>
                    <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin size={14} className="mr-1 text-brand-primary" />
                        Downtown Austin, TX
                    </div>
                </div>

                <div className="flex justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <Bed size={16} /> 2 Beds
                    </div>
                    <div className="flex items-center gap-2">
                        <Bath size={16} /> 2 Baths
                    </div>
                </div>

                <Separator />

                <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Rent</span>
                        <span className="font-bold">$3,200/mo</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Deposit</span>
                        <span className="font-bold">$1,000</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-brand-secondary">
                        <span>Application Fee</span>
                        <span>$0.00</span>
                    </div>
                </div>

                <Badge variant="outline" className="w-full justify-center py-2 bg-green-50 text-green-700 border-green-200">
                    Available Immediately
                </Badge>
            </CardContent>
        </Card>
    );
}
