import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Button } from "@/components/ui/button";
import { Check, X, Eye, FileText } from "lucide-react";
import { getAdminApplications } from "@/app/actions/admin";
import { ApplicationActions } from "./actions"; // Client component for buttons

export default async function AdminApplicationsPage() {
    const applications = await getAdminApplications();

    return (
        <div className="min-h-screen bg-[#F5F7F8] font-sans flex">
            <AdminSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="max-w-[1200px] mx-auto">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="font-serif text-3xl font-bold text-brand-neutral mb-2">Applications</h1>
                            <p className="text-muted-foreground">Review and approve tenant applications</p>
                        </div>
                    </div>

                    {/* Applications List */}
                    <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-zinc-50 border-b border-zinc-200 text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                                <tr>
                                    <th className="p-4 pl-6">Applicant</th>
                                    <th className="p-4">Property</th>
                                    <th className="p-4">Income</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Submitted</th>
                                    <th className="p-4 text-right pr-6">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                                {applications.map((app) => (
                                    <tr key={app.id} className="hover:bg-zinc-50/50 transition-colors">
                                        <td className="p-4 pl-6">
                                            <div>
                                                <p className="font-bold text-brand-neutral">
                                                    {app.user?.first_name} {app.user?.last_name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">{app.user?.email}</p>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div>
                                                <p className="font-medium text-brand-primary">{app.property?.title}</p>
                                                <p className="text-xs text-muted-foreground">{app.property?.address}</p>
                                            </div>
                                        </td>
                                        <td className="p-4 font-mono text-zinc-600">
                                            {app.income ? `$${app.income.toLocaleString()}` : "N/A"}
                                        </td>
                                        <td className="p-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 uppercase tracking-wide">
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-muted-foreground text-xs">
                                            {new Date(app.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="p-4 text-right pr-6">
                                            <ApplicationActions id={app.id} />
                                        </td>
                                    </tr>
                                ))}
                                {applications.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="p-12 text-center text-muted-foreground">
                                            No pending applications at this time.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
