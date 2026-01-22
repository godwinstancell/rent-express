import { Badge } from "@/components/ui/badge";
import { MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const ACTIVITY = [
    { name: "Marcus Chen", action: "Lease Signed", unit: "402-B", date: "Oct 24, 2024", status: "Approved" },
    { name: "Sarah Jenkins", action: "Maintenance Request", unit: "1104", date: "Oct 24, 2024", status: "Urgent" },
    { name: "Elena Rodriguez", action: "Lease Renewal", unit: "PH-01", date: "Oct 23, 2024", status: "Pending" },
    { name: "David Kim", action: "Rent Payment", unit: "605-A", date: "Oct 23, 2024", status: "Approved" },
    { name: "Chloe Thompson", action: "Application Submitted", unit: "812", date: "Oct 22, 2024", status: "Pending" },
];

export function RecentActivity() {
    return (
        <div className="bg-white rounded-xl shadow-sm shadow-zinc-200 border border-zinc-100 overflow-hidden mb-8">
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
                <h3 className="font-serif text-lg font-bold text-brand-neutral">Recent Activity</h3>
                <Button variant="ghost" className="text-xs font-bold text-brand-primary">Export CSV</Button>
            </div>

            <div className="w-full overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-[#fcfbf9] text-[10px] uppercase font-bold tracking-widest text-muted-foreground/70">
                        <tr>
                            <th className="px-6 py-4">Resident</th>
                            <th className="px-6 py-4">Action</th>
                            <th className="px-6 py-4">Unit #</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50">
                        {ACTIVITY.map((item, i) => (
                            <tr key={i} className="hover:bg-zinc-50 transition-colors">
                                <td className="px-6 py-4 font-medium flex items-center gap-3">
                                    <Avatar className="h-8 w-8 bg-zinc-100 text-zinc-500">
                                        <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    {item.name}
                                </td>
                                <td className="px-6 py-4 text-brand-neutral font-medium">{item.action}</td>
                                <td className="px-6 py-4 text-muted-foreground">{item.unit}</td>
                                <td className="px-6 py-4 text-muted-foreground">{item.date}</td>
                                <td className="px-6 py-4">
                                    <Badge variant="secondary" className={
                                        item.status === "Approved" ? "bg-green-100 text-green-700 hover:bg-green-100" :
                                            item.status === "Urgent" ? "bg-red-100 text-red-700 hover:bg-red-100" :
                                                "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                                    }>
                                        {item.status}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-muted-foreground hover:text-brand-neutral">
                                        <MoreHorizontal size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-zinc-100 flex justify-end gap-2">
                <Button variant="outline" size="sm" className="h-8 text-xs" disabled>Previous</Button>
                <Button variant="outline" size="sm" className="h-8 text-xs">Next</Button>
            </div>
        </div>
    );
}
