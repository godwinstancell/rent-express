import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Home, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DashboardEmptyPage() {
    return (
        <div className="min-h-screen bg-[#FAFAF5]">
            <DashboardHeader />

            <main className="container mx-auto px-4 pt-20 flex flex-col items-center justify-center text-center min-h-[60vh]">
                <div className="relative mb-8">
                    <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-full opacity-50"></div>
                    <div className="relative bg-white p-8 rounded-2xl shadow-sm border border-border/40">
                        <Home size={64} className="text-brand-primary/40" />
                    </div>
                </div>

                <h1 className="font-serif text-3xl md:text-5xl font-bold text-brand-neutral mb-4">Welcome Home!</h1>
                <p className="text-muted-foreground max-w-lg text-lg mb-10">
                    You don't have an active lease yet. Find your perfect apartment and complete the application to see your dashboard here.
                </p>

                <Link href="/explore">
                    <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white font-bold h-14 px-8 text-lg uppercase tracking-widest shadow-lg gap-2">
                        Find a Home
                        <ArrowRight size={20} />
                    </Button>
                </Link>
            </main>
        </div>
    );
}
