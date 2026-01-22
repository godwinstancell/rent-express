import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, FileText, MessageSquare } from "lucide-react";
import Link from "next/link";

interface StatCardsProps {
    rentDue: string;
    maintenanceCount: number;
}

export function StatCards({ rentDue, maintenanceCount }: StatCardsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Rent Card */}
            <Card className="border-none shadow-sm bg-white p-2">
                <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Rent & Utilities</span>
                        <Badge variant="destructive" className="uppercase text-[10px] tracking-wider py-1 px-2">Overdue</Badge>
                    </div>
                    <h2 className="font-serif text-4xl font-bold text-brand-neutral mb-1">{rentDue} Due</h2>
                    <p className="text-muted-foreground text-sm mb-6">May billing cycle</p>

                    <Button className="w-full bg-[#A67B5B] hover:bg-[#8e684d] text-white font-bold h-12 uppercase tracking-widest shadow-md">
                        Pay Now
                    </Button>
                </CardContent>
            </Card>

            {/* Maintenance Card */}
            <Card className="border-none shadow-sm bg-white p-2">
                <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Maintenance</span>
                        <Wrench size={16} className="text-muted-foreground/50" />
                    </div>
                    <h2 className="font-serif text-3xl font-bold text-brand-neutral mb-1">
                        {maintenanceCount > 0 ? `${maintenanceCount} Active` : "No active issues"}
                    </h2>
                    <p className="text-muted-foreground text-sm mb-6">
                        {maintenanceCount > 0 ? "Technicians have been notified." : "Everything looks good in Unit 402."}
                    </p>

                    <Link href="/dashboard/maintenance/new" className="w-full">
                        <Button variant="outline" className="w-full border-zinc-200 font-bold h-12 uppercase tracking-widest text-xs hover:bg-zinc-50">
                            Report Issue
                        </Button>
                    </Link>
                </CardContent>
            </Card>

            {/* Lease Card */}
            <Card className="border-none shadow-sm bg-white p-2">
                <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-primary/5 flex items-center justify-center text-brand-primary">
                        <FileText size={20} />
                    </div>
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">My Lease</span>
                        <h3 className="font-serif text-xl font-bold text-brand-neutral">Active Lease</h3>
                        <p className="text-sm text-brand-primary font-medium hover:underline cursor-pointer">Ends Mar 2025 • View Details</p>
                    </div>
                </CardContent>
            </Card>

            {/* Messages Card */}
            <Card className="border-none shadow-sm bg-white p-2">
                <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-primary/5 flex items-center justify-center text-brand-primary relative">
                        <MessageSquare size={20} />
                        <span className="absolute top-0 right-0 w-4 h-4 bg-brand-primary text-white text-[10px] flex items-center justify-center rounded-full border border-white">2</span>
                    </div>
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Messages</span>
                        <h3 className="font-serif text-xl font-bold text-brand-neutral">2 New Messages</h3>
                        <p className="text-sm text-muted-foreground">From Property Manager</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
