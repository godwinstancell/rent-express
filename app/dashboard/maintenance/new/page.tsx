import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { MaintenanceForm } from "@/components/dashboard/MaintenanceForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function MaintenancePage() {
    return (
        <div className="min-h-screen bg-[#FAFAF5] pb-20">
            {/* Reusing Dashboard Header for logged-in context */}
            <DashboardHeader />

            <main className="container mx-auto px-4 pt-8">
                <div className="max-w-3xl mx-auto">

                    {/* Breadcrumb / Back Navigation */}
                    <div className="mb-8">
                        <Link href="/dashboard">
                            <Button variant="ghost" className="pl-0 gap-2 text-muted-foreground hover:text-brand-primary">
                                <ArrowLeft size={16} />
                                Back to Dashboard
                            </Button>
                        </Link>
                    </div>

                    {/* Page Content */}
                    <div className="space-y-2 mb-8">
                        <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-neutral">
                            Maintenance Request
                        </h1>
                        <p className="text-muted-foreground">
                            Submit a new service request for your unit. For emergencies, please call the hotline immediately.
                        </p>
                    </div>

                    {/* Form Container */}
                    <div className="bg-white rounded-xl shadow-sm border border-border/40 p-6 md:p-8">
                        <MaintenanceForm />
                    </div>

                </div>
            </main>
        </div>
    );
}
