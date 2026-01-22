import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatCards } from "@/components/dashboard/StatCards";
import { PaymentHistory } from "@/components/dashboard/PaymentHistory";
import { getUserDashboardData } from "@/app/actions/dashboard";

export default async function DashboardPage() {
    const dashboardData = await getUserDashboardData();

    return (
        <div className="min-h-screen bg-brand-cream/30 font-sans pb-20">
            <DashboardHeader
                userName={dashboardData.user.firstName || 'Resident'}
                unitNumber={dashboardData.lease.unitNumber}
            />

            <main className="max-w-7xl mx-auto px-4 md:px-8 pt-12">
                {/* Welcome Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-10">
                    <div>
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-neutral mb-2">
                            Welcome home, {dashboardData.user.firstName || 'Resident'}
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            {dashboardData.lease.unitNumber} • {dashboardData.lease.propertyName}
                        </p>
                    </div>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </div>

                <StatCards
                    rentDue={dashboardData.lease.rentAmount}
                    maintenanceCount={dashboardData.maintenance.activeCount}
                />

                <PaymentHistory />
            </main>
        </div>
    );
}
