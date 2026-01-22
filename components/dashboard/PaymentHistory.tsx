import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const HISTORY = [
    { date: "May 01, 2024", amount: "$2,400.00", status: "Pending", receipt: true },
    { date: "Apr 01, 2024", amount: "$2,400.00", status: "Paid", receipt: true },
    { date: "Mar 01, 2024", amount: "$2,400.00", status: "Paid", receipt: true },
];

export function PaymentHistory() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-zinc-100 overflow-hidden">
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
                <h3 className="font-serif text-2xl font-bold text-brand-neutral">Payment History</h3>
                <Button variant="ghost" className="text-brand-primary font-bold text-xs uppercase hover:bg-brand-primary/5">View All</Button>
            </div>

            <div className="w-full">
                <div className="grid grid-cols-4 px-6 py-4 bg-brand-cream/20 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    <div>Date</div>
                    <div>Amount</div>
                    <div>Status</div>
                    <div className="text-right">Receipt</div>
                </div>

                <div className="divide-y divide-zinc-100">
                    {HISTORY.map((item, i) => (
                        <div key={i} className="grid grid-cols-4 px-6 py-5 items-center hover:bg-zinc-50 transition-colors">
                            <div className="font-bold text-brand-neutral">{item.date}</div>
                            <div className="text-muted-foreground">{item.amount}</div>
                            <div>
                                <Badge variant="secondary" className={
                                    item.status === "Pending" ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100" :
                                        "bg-green-100 text-green-700 hover:bg-green-100"
                                }>
                                    {item.status}
                                </Badge>
                            </div>
                            <div className="text-right">
                                <Button variant="ghost" size="sm" className="h-8 gap-2 text-brand-primary hover:text-brand-primary ml-auto">
                                    <Download size={14} /> <span className="hidden md:inline">Download</span>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
