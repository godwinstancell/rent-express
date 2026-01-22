import { Zap, Video, Key } from "lucide-react";

export function ValueProp() {
    return (
        <section className="bg-brand-cream dark:bg-[#141b1e] py-24 px-4 font-sans">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-brand-primary">
                        Redefining the Rental Experience
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Luxury speed meets digital convenience in every step of your
                        journey.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="bg-white dark:bg-white/5 p-10 rounded-xl border border-[#dee1e3]/50 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow">
                        <Zap className="text-brand-primary text-4xl mb-6" size={40} />
                        <h3 className="font-serif text-xl font-bold mb-3 text-brand-neutral">
                            Lease in 24 Hours
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                            High-speed digital processing for the modern renter. Approved
                            before your luggage is packed.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-white/5 p-10 rounded-xl border border-[#dee1e3]/50 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow">
                        <Video className="text-brand-primary text-4xl mb-6" size={40} />
                        <h3 className="font-serif text-xl font-bold mb-3 text-brand-neutral">
                            Virtual Tours Only
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                            Curated, high-fidelity video walk-throughs of every unit. No
                            surprises, just perfection.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-white/5 p-10 rounded-xl border border-[#dee1e3]/50 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow">
                        <Key className="text-brand-primary text-4xl mb-6" size={40} />
                        <h3 className="font-serif text-xl font-bold mb-3 text-brand-neutral">
                            Digital Keys
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                            Immediate access upon approval through our secure app. Move-in day
                            made effortless.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
