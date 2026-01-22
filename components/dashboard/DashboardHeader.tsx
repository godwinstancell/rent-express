import { Hexagon, Bell, User, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DashboardHeaderProps {
    userName?: string;
    unitNumber?: string;
}

export function DashboardHeader({ userName = "Alex", unitNumber = "Unit 402" }: DashboardHeaderProps) {
    return (
        <header className="bg-white border-b border-zinc-100 py-4 px-8 sticky top-0 z-50 font-sans">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link href="/dashboard" className="flex items-center gap-2 text-brand-primary">
                    <Hexagon fill="currentColor" className="text-brand-primary" size={24} />
                    <span className="font-serif text-xl font-bold text-brand-neutral tracking-tight">Rent Express</span>
                </Link>

                {/* Nav Links */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="/dashboard" className="text-brand-neutral hover:text-brand-primary transition-colors">Dashboard</Link>
                    <Link href="#" className="hover:text-brand-neutral transition-colors">Payments</Link>
                    <Link href="#" className="hover:text-brand-neutral transition-colors">Maintenance</Link>
                    <Link href="#" className="hover:text-brand-neutral transition-colors">Lease</Link>
                </nav>

                {/* Profile Actions */}
                <div className="flex items-center gap-4">
                    <button className="relative text-muted-foreground hover:text-brand-neutral transition-colors">
                        <Bell size={20} />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Avatar className="h-9 w-9 bg-brand-primary/10 text-brand-primary cursor-pointer hover:bg-brand-primary/20 transition-colors">
                                <AvatarFallback className="font-bold">A</AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>My Account</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <Link href="/dashboard/settings">
                                <DropdownMenuItem className="cursor-pointer">
                                    <Settings className="mr-2 h-4 w-4" />
                                    <span>Settings</span>
                                </DropdownMenuItem>
                            </Link>
                            <Link href="#">
                                <DropdownMenuItem className="cursor-pointer">
                                    <User className="mr-2 h-4 w-4" />
                                    <span>Profile</span>
                                </DropdownMenuItem>
                            </Link>
                            <DropdownMenuSeparator />
                            <Link href="/login">
                                <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600">
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Log out</span>
                                </DropdownMenuItem>
                            </Link>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}
