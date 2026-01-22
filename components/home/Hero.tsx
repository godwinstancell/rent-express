import { MapPin, Calendar, DollarSign } from "lucide-react";

export function Hero() {
    return (
        <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden font-sans">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/30"></div>
                <img
                    alt="Luxury high-end apartment interior with floor to ceiling windows"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8JZ5okWQvlhtTGvPBKaPO5Ouh6fPSSUmy3OKJ0m-N8bpb7pGPLqntrEFS99S-WM5GkUyEUnVKwLd1La71Fn9DeIOsQomyQhmU8L2A5LzmjXU2EfKSHZP32qgKJ4ePyw6XMHbmDy6yL6BHPDv5GTiohaBYwt5TcTYZ_-XZYmPzr6PMxq248Xo1-4iy-4AGui-YeRod6os5bN_BcicDr_0bOzogV3iuuRRLLzCQ0qYnxMSyrVeojOJCh82DI9snPWGH5MPrNx5APWQ4"
                />
            </div>
            <div className="relative z-10 w-full max-w-[1200px] px-4 flex flex-col items-center text-center">
                <h1 className="font-serif text-white text-5xl md:text-7xl font-black mb-6 drop-shadow-lg leading-tight">
                    Rent as Fast as You <br />
                    Book a Hotel
                </h1>
                <p className="text-white text-lg md:text-xl font-normal mb-10 max-w-2xl opacity-95">
                    Experience the luxury of high-end leasing with a boutique hotel
                    aesthetic and 24-hour approval.
                </p>
                {/* Search Bar (Glass-morphism) */}
                <div className="glass-morphism w-full max-w-4xl p-2 rounded-xl flex flex-col md:flex-row items-center gap-2 shadow-2xl">
                    <div className="flex-1 w-full flex items-center px-4 border-r border-gray-200/50 dark:border-white/10">
                        <MapPin className="text-brand-primary mr-3" size={24} />
                        <input
                            className="w-full bg-transparent border-none focus:ring-0 text-sm py-4 placeholder:text-gray-500 outline-none text-brand-neutral"
                            placeholder="Location"
                            type="text"
                        />
                    </div>
                    <div className="flex-1 w-full flex items-center px-4 border-r border-gray-200/50 dark:border-white/10">
                        <Calendar className="text-brand-primary mr-3" size={24} />
                        <input
                            className="w-full bg-transparent border-none focus:ring-0 text-sm py-4 placeholder:text-gray-500 outline-none text-brand-neutral"
                            placeholder="Date"
                            type="text"
                        />
                    </div>
                    <div className="flex-1 w-full flex items-center px-4">
                        <DollarSign className="text-brand-primary mr-3" size={24} />
                        <input
                            className="w-full bg-transparent border-none focus:ring-0 text-sm py-4 placeholder:text-gray-500 outline-none text-brand-neutral"
                            placeholder="Price"
                            type="text"
                        />
                    </div>
                    <button className="w-full md:w-auto bg-brand-secondary text-white px-8 py-4 rounded-lg font-bold text-sm whitespace-nowrap hover:brightness-110 transition-all uppercase tracking-widest shadow-lg cursor-pointer">
                        Find My Apartment
                    </button>
                </div>
            </div>
        </section>
    );
}
