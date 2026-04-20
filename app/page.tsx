import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { CollectionPreview } from "@/components/sections/CollectionPreview";
import { VIPLounge } from "@/components/sections/VIPLounge";
import { Philosophy } from "@/components/sections/Philosophy";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <CollectionPreview />
      <Philosophy />
      <VIPLounge />
      <ContactSection />
    </>
  );
}
