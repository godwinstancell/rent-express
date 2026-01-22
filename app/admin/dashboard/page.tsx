import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminMetrics } from "@/components/admin/AdminMetrics";
import { RecentActivity } from "@/components/admin/RecentActivity";
import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { getAdminStats } from "@/app/actions/admin";

export default async function AdminDashboardPage() {
    const stats = await getAdminStats();

    return (
        <div className="min-h-screen bg-[#F5F7F8] font-sans flex">
            <AdminSidebar />

            <main className="flex-1 ml-64">
                {/* Header */}
                <header className="bg-white border-b border-zinc-200 py-4 px-8 flex justify-between items-center sticky top-0 z-40">
                    <h1 className="font-serif text-2xl font-bold text-brand-neutral">Admin Command Center</h1>

                    <div className="flex items-center gap-6">
                        <div className="relative w-72">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                            <Input placeholder="Search data..." className="pl-9 bg-zinc-50 border-zinc-200 focus-visible:ring-0 focus-visible:border-brand-primary" />
                        </div>
                        <button className="relative text-muted-foreground hover:text-brand-neutral transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>
                    </div>
                </header>

                <div className="p-8 max-w-[1600px] mx-auto">
                    <AdminMetrics stats={stats} />

                    <RecentActivity />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Market Trends Mockup */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm shadow-zinc-200 border border-zinc-100">
                            <h3 className="font-serif text-lg font-bold text-brand-neutral mb-6">Market Trends</h3>
                            <div className="flex items-end justify-between h-48 gap-4 px-4">
                                {[50, 70, 60, 85, 95, 100].map((h, i) => (
                                    <div key={i} className="w-full bg-[#5D7C89] rounded-t-sm opacity-90 hover:opacity-100 transition-opacity" style={{ height: `${h}%` }}></div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-4 text-xs text-muted-foreground">
                                <span>May</span>
                                <span>Jun</span>
                                <span>Jul</span>
                                <span>Aug</span>
                                <span>Sep</span>
                                <span>Oct</span>
                            </div>
                        </div>

                        {/* Upcoming Renewals */}
                        <div className="bg-white p-6 rounded-xl shadow-sm shadow-zinc-200 border border-zinc-100">
                            <h3 className="font-serif text-lg font-bold text-brand-neutral mb-6">Upcoming Renewals</h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-[#A67B5B]"></div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-brand-neutral">Unit 1405 — Exp. 12 Days</p>
                                        <p className="text-xs text-muted-foreground">$5,200/mo</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-zinc-300"></div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-brand-neutral">Unit 302-A — Exp. 28 Days</p>
                                        <p className="text-xs text-muted-foreground">$3,450/mo</p>
                                    </div>
                                </div>
                                <div className="mt-8 pt-4 border-t border-zinc-50">
                                    <button className="text-xs font-bold text-brand-primary uppercase tracking-widest w-full text-center">View All Lease Exposures</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
