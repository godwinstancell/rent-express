import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";

export function FilterBar() {
    return (
        <div className="sticky top-[73px] z-40 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 py-4 px-4 md:px-8 flex flex-col md:flex-row gap-4 items-center justify-between font-sans">
            <div className="flex flex-1 items-center gap-2 w-full md:max-w-md bg-white dark:bg-zinc-900 border rounded-md px-3 h-12 shadow-sm focus-within:ring-1 focus-within:ring-brand-primary">
                <Search className="text-muted-foreground" size={20} />
                <Input
                    placeholder="Search by city, neighborhood, or address..."
                    className="border-none shadow-none focus-visible:ring-0 px-0 h-full"
                />
            </div>

            <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                <Button variant="outline" className="rounded-full border-zinc-200 hover:border-brand-primary hover:text-brand-primary h-10 px-6">
                    Price Range
                </Button>
                <Button variant="outline" className="rounded-full border-zinc-200 hover:border-brand-primary hover:text-brand-primary h-10 px-6">
                    Move-in Date
                </Button>
                <Button variant="outline" className="rounded-full border-zinc-200 hover:border-brand-primary hover:text-brand-primary h-10 px-6">
                    Pet Friendly
                </Button>
                <Button variant="outline" className="rounded-full border-zinc-200 hover:border-brand-primary hover:text-brand-primary h-10 gap-2 px-6">
                    <SlidersHorizontal size={16} /> More Filters
                </Button>
            </div>
        </div>
    );
}
