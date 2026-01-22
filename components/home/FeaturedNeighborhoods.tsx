import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const neighborhoods = [
    {
        name: "New York",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBDaBkHxOr0Fgf0WRgoZfaqGvSS5iAYnwDRhjZ2QsYBVh-YbKCk1qTNyDeC_SSpZXDKG5RSvW-B8Kf49ovjOwMjBZM-ZLUSctiCcN43zf4LWy5xjw0oPR9QH1eZp6VU32nte44WeryjimukwYcfCWnHewNudAm6nb3ngwXMqgVgBAP_wYrc_2ZSV3yVr54n9krTLKQEMsnXJROwV0bxKio-0_VyREZ5cdvGraH86SzeuKRhDt4psTTqmQ6yYC2K9C5I3KZXA2f4Jnh4",
        price: "$4,500",
        badge: "Available Now",
    },
    {
        name: "Austin",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuACRAfhAww7VuZN-JFfudALWjikSkYZwkVd9u5gXtjAficMYlhdKfQfcDNPlyWih89YzH4EevlbLKAecQvWNGJWScZvIhuxsRO0X2E-9QpVo-dPheRd7adr3k9e4aXpT_GATx0Q9cUh-qxSOQ1nDRZZY5K7ilEWCvEUWjjsJCVPtVBE6doXVu3vKYVGWWxqI7Yhk4NK1vl3nmwPF4xHiCzrLUMbKaLzNmYFAkMdBhHQraewlXklcbHgFdH6ZYFVcnSuyjSClmeGsN-5",
        price: "$2,800",
        badge: "Fastest Growth",
    },
    {
        name: "Chicago",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDRnOzoBIG7KTPjcPlM8pIy5nmL-3d2Ht0S5llFj_Pz0oE9nWdFtoxJWdDr3xoWPYQ_ilS-OL-siEe6l6ktaPFKINr8oYlSr6nFoZ4CxwtuOnbgXu1w2f_Z-mfynDtx3f7mdzwvlu0cRuQVT4vCLee_J_FS3hA6X14rHdFNTkS2ExJVPmWUFb5rqhMYyj4K9hjLns9CszAWtqakol9G5IaOqeh7BkKSLvu4beV7X6DDEsrqi3yrnJ3e3UzFzjrE9sbRGjn40jQZhalx",
        price: "$3,200",
        badge: "New Units",
    },
];

export function FeaturedNeighborhoods() {
    return (
        <section className="py-24 px-4 overflow-hidden font-sans">
            <div className="max-w-[1200px] mx-auto">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="font-serif text-4xl font-bold mb-2 text-brand-neutral">
                            Featured Neighborhoods
                        </h2>
                        <p className="text-gray-500">
                            Curated locations for the modern professional.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 dark:border-white/10 cursor-pointer"
                            aria-label="Previous neighborhood"
                        >
                            <ChevronLeft size={24} className="text-brand-neutral" />
                        </button>
                        <button
                            className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 dark:border-white/10 cursor-pointer"
                            aria-label="Next neighborhood"
                        >
                            <ChevronRight size={24} className="text-brand-neutral" />
                        </button>
                    </div>
                </div>
                <div className="flex gap-8 overflow-x-auto pb-8 snap-x no-scrollbar">
                    {neighborhoods.map((city) => (
                        <Link
                            key={city.name}
                            href={`/explore?city=${city.name}`}
                            className="flex-shrink-0 w-[350px] snap-start group cursor-pointer block"
                        >
                            <div className="relative h-[450px] rounded-xl overflow-hidden mb-4">
                                <img
                                    alt={`${city.name} City Skyline`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    src={city.image}
                                />
                                <div className="absolute top-4 left-4 bg-brand-primary text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest">
                                    {city.badge}
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <h4 className="font-serif text-2xl font-bold text-brand-neutral">
                                    {city.name}
                                </h4>
                                <span className="bg-brand-primary/10 text-brand-primary text-sm font-bold px-3 py-1 rounded">
                                    Avg Rent: {city.price}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
