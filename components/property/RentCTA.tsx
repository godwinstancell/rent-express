"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Calendar as CalendarIcon, Zap } from "lucide-react";
import Link from "next/link";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { format } from "date-fns";

interface RentCTAProps {
    price: string;
    propertyId: string;
}

export function RentCTA({ price, propertyId }: RentCTAProps) {
    const [date, setDate] = useState<Date>();

    return (
        <Card className="sticky top-24 border-border/50 shadow-xl shadow-brand-neutral/5 overflow-hidden">
            <CardHeader className="bg-brand-cream/30 border-b border-border/50 pb-6">
                <div className="flex justify-between items-center mb-1">
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-serif font-bold text-brand-neutral">{price}</span>
                        <span className="text-muted-foreground text-sm">/mo</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-brand-primary bg-brand-primary/10 px-2 py-1 rounded-sm border border-brand-primary/20">
                        <Zap size={10} fill="currentColor" /> Instant Lease
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-6 space-y-5">
                {/* Move-in Date Picker */}
                <div className="space-y-2">
                    <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Move-in Date</span>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal h-12 border-zinc-200 bg-white",
                                    !date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "MMMM do, yyyy") : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>

                {/* Lease Term Select */}
                <div className="space-y-2">
                    <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Lease Term</span>
                    <Select defaultValue="12">
                        <SelectTrigger className="w-full h-12 border-zinc-200 bg-white">
                            <SelectValue placeholder="Select term" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="12">12 Months (Standard)</SelectItem>
                            <SelectItem value="18">18 Months</SelectItem>
                            <SelectItem value="24">24 Months</SelectItem>
                            <SelectItem value="6">6 Months (+15%)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="pt-2 text-xs text-muted-foreground leading-relaxed">
                    <p>By clicking "Apply Now" you agree to our Terms of Service and digital leasing process. No application fee.</p>
                </div>
            </CardContent>

            <CardFooter className="p-6 pt-0 flex flex-col gap-3">
                <Link href={`/apply/${propertyId}`} className="w-full">
                    <Button className="w-full bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold h-14 text-lg shadow-md shadow-brand-secondary/20 uppercase tracking-widest">
                        Apply Now
                    </Button>
                </Link>
                <Button variant="outline" className="w-full border-brand-primary/20 text-brand-primary font-bold h-12 hover:bg-brand-primary/5 uppercase tracking-widest">
                    Schedule Viewing
                </Button>
            </CardFooter>
        </Card>
    );
}
