import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyDetails } from "@/components/property/PropertyDetails";
import { RentCTA } from "@/components/property/RentCTA";
import { getProperty } from "@/app/actions/properties";
import { notFound } from "next/navigation";

interface PageProps {
    params: {
        slug: string;
    };
}

export default async function PropertyPage({ params }: PageProps) {
    const property = await getProperty(params.slug);

    if (!property) {
        notFound();
    }

    // Ensure we have at least 3 images for the gallery layout
    const galleryImages = property.images && property.images.length >= 3
        ? property.images
        : [
            property.images?.[0] || "https://lh3.googleusercontent.com/aida-public/AB6AXuA8JZ5okWQvlhtTGvPBKaPO5Ouh6fPSSUmy3OKJ0m-N8bpb7pGPLqntrEFS99S-WM5GkUyEUnVKwLd1La71Fn9DeIOsQomyQhmU8L2A5LzmjXU2EfKSHZP32qgKJ4ePyw6XMHbmDy6yL6BHPDv5GTiohaBYwt5TcTYZ_-XZYmPzr6PMxq248Xo1-4iy-4AGui-YeRod6os5bN_BcicDr_0bOzogV3iuuRRLLzCQ0qYnxMSyrVeojOJCh82DI9snPWGH5MPrNx5APWQ4",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDRnOzoBIG7KTPjcPlM8pIy5nmL-3d2Ht0S5llFj_Pz0oE9nWdFtoxJWdDr3xoWPYQ_ilS-OL-siEe6l6ktaPFKINr8oYlSr6nFoZ4CxwtuOnbgXu1w2f_Z-mfynDtx3f7mdzwvlu0cRuQVT4vCLee_J_FS3hA6X14rHdFNTkS2ExJVPmWUFb5rqhMYyj4K9hjLns9CszAWtqakol9G5IaOqeh7BkKSLvu4beV7X6DDEsrqi3yrnJ3e3UzFzjrE9sbRGjn40jQZhalx",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuACRAfhAww7VuZN-JFfudALWjikSkYZwkVd9u5gXtjAficMYlhdKfQfcDNPlyWih89YzH4EevlbLKAecQvWNGJWScZvIhuxsRO0X2E-9QpVo-dPheRd7adr3k9e4aXpT_GATx0Q9cUh-qxSOQ1nDRZZY5K7ilEWCvEUWjjsJCVPtVBE6doXVu3vKYVGWWxqI7Yhk4NK1vl3nmwPF4xHiCzrLUMbKaLzNmYFAkMdBhHQraewlXklcbHgFdH6ZYFVcnSuyjSClmeGsN-5"
        ].slice(0, 3);

    return (
        <main className="min-h-screen bg-brand-cream/30 pb-20">
            <div className="max-w-[1240px] mx-auto px-4 md:px-8 pt-6">
                {/* Gallery Section */}
                <PropertyGallery images={galleryImages} />

                {/* Main Content Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8">
                    {/* Left Column: Details */}
                    <div className="lg:col-span-8">
                        <PropertyDetails
                            title={property.title}
                            address={`${property.address}, ${property.city}`}
                            beds={property.bedrooms}
                            baths={Math.round(property.bathrooms * 10) / 10} // rounding
                            sqft={property.sqft}
                            description={property.description}
                            amenities={property.amenities}
                        />
                    </div>

                    {/* Right Column: Sticky CTA */}
                    <div className="lg:col-span-4 relative">
                        <RentCTA price={property.priceFormatted!} propertyId={property.id} />
                    </div>
                </div>
            </div>
        </main>
    );
}
