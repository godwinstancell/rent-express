import { Hexagon, LayoutDashboard, Building2, Users, Receipt, Wrench, Settings } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function AdminSidebar() {
    return (
        <aside className="w-64 bg-[#2C4E61] text-white flex flex-col h-screen fixed left-0 top-0 z-50">
            <div className="p-6 flex items-center gap-2 mb-6">
                <Hexagon fill="white" className="text-white" size={24} />
                <span className="font-serif text-xl font-bold tracking-tight">Rent Express</span>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                <a href="#" className="flex items-center gap-3 px-4 py-3 bg-white/10 rounded-lg text-sm font-medium text-white shadow-sm">
                    <LayoutDashboard size={18} /> Dashboard
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-white/70 hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
                    <Building2 size={18} /> Properties
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-white/70 hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
                    <Users size={18} /> Tenants
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-white/70 hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
                    <Receipt size={18} /> Financials
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-white/70 hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
                    <Wrench size={18} /> Maintenance
                </a>
            </nav>

            <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 bg-[#A67B5B] text-white border-2 border-[#2C4E61]">
                        <AvatarFallback className="font-bold text-xs">JD</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">Jane Doe</p>
                        <p className="text-xs text-white/60 truncate">Senior Manager</p>
                    </div>
                    <Settings size={16} className="text-white/60 cursor-pointer hover:text-white" />
                </div>
            </div>
        </aside>
    );
}
