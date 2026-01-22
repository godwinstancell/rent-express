import { Hero } from "@/components/home/Hero";
import { ValueProp } from "@/components/home/ValueProp";
import { FeaturedNeighborhoods } from "@/components/home/FeaturedNeighborhoods";
import { TrustBar } from "@/components/home/TrustBar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ValueProp />
      <FeaturedNeighborhoods />
      <TrustBar />
    </main>
  );
}
