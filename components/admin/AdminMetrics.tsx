import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Wallet, AlertCircle, Hourglass } from "lucide-react";
import { AdminStats } from "@/app/actions/admin";

interface AdminMetricsProps {
    stats: AdminStats;
}

export function AdminMetrics({ stats }: AdminMetricsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

            {/* Occupancy Rate */}
            <Card className="border-none shadow-sm shadow-zinc-200">
                <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Occupancy Rate</span>
                        <TrendingUp size={16} className="text-green-500" />
                    </div>
                    <div className="flex items-end gap-2">
                        <h3 className="text-3xl font-bold text-brand-neutral">{stats.occupancyRate}%</h3>
                        <span className="text-xs text-green-600 font-bold mb-1">+{stats.occupancyChange}% from last month</span>
                    </div>
                    <div className="w-full h-1 bg-gray-100 mt-4 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500" style={{ width: `${stats.occupancyRate}%` }}></div>
                    </div>
                </CardContent>
            </Card>

            {/* Pending Applications */}
            <Card className="border-none shadow-sm shadow-zinc-200">
                <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Pending Applications</span>
                        <Hourglass size={16} className="text-[#A67B5B]" />
                    </div>
                    <h3 className="text-3xl font-bold text-brand-neutral">{stats.pendingApplications}</h3>
                    <span className="text-xs text-muted-foreground">{stats.pendingApplications} requiring urgent review</span>
                </CardContent>
            </Card>

            {/* Revenue MTD */}
            <Card className="border-none shadow-sm shadow-zinc-200">
                <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Revenue MTD</span>
                        <Wallet size={16} className="text-blue-500" />
                    </div>
                    <h3 className="text-3xl font-bold text-brand-neutral">${stats.revenueMTD.toLocaleString()}</h3>
                    <span className="text-xs text-muted-foreground">Target: $150,000</span>
                </CardContent>
            </Card>

            {/* Open Maintenance */}
            <Card className="border-none shadow-sm shadow-zinc-200">
                <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Open Maintenance</span>
                        <AlertCircle size={16} className="text-red-500" />
                    </div>
                    <div className="flex items-end gap-2">
                        <h3 className="text-3xl font-bold text-brand-neutral">{stats.openMaintenance} <span className="text-sm font-bold text-red-500 uppercase">{stats.urgentMaintenance > 0 ? "Urgent" : ""}</span></h3>
                    </div>
                    <span className="text-xs text-muted-foreground">{stats.openMaintenance} total requests pending</span>
                </CardContent>
            </Card>
        </div>
    );
}
