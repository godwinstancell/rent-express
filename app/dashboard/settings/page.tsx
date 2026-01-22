import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { SettingsForm } from "@/components/dashboard/SettingsForm";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
    return (
        <div className="min-h-screen bg-[#FAFAF5]">
            <DashboardHeader />

            <main className="container mx-auto px-4 pt-12 max-w-4xl">
                <div className="space-y-6">
                    <div>
                        <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-neutral">Account Settings</h1>
                        <p className="text-muted-foreground mt-2">Manage your profile updates and communication preferences.</p>
                    </div>
                    <Separator className="bg-zinc-200" />

                    <div className="flex flex-col md:flex-row gap-12 mt-8">
                        {/* Sidebar (Visual only for now, could be real nav) */}
                        <aside className="hidden md:block w-64 space-y-2">
                            <div className="bg-white/50 p-2 rounded-lg">
                                <button className="w-full text-left px-4 py-2 font-bold text-brand-primary bg-white rounded shadow-sm">General</button>
                                <button className="w-full text-left px-4 py-2 font-medium text-muted-foreground hover:bg-white/50 hover:text-brand-neutral rounded transition-colors">Security</button>
                                <button className="w-full text-left px-4 py-2 font-medium text-muted-foreground hover:bg-white/50 hover:text-brand-neutral rounded transition-colors">Billing</button>
                            </div>
                        </aside>

                        {/* Content */}
                        <div className="flex-1">
                            <SettingsForm />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
