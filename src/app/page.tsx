import { HeroSection } from "@/components/sections/HeroSection"
import { OpeningSection } from "@/components/sections/OpeningSection"
import { CountdownSection } from "@/components/sections/CountdownSection"
import { LoveStorySection } from "@/components/sections/LoveStorySection"
import { EventSection } from "@/components/sections/EventSection"
import { GallerySection } from "@/components/sections/GallerySection"
import { RSVPSection } from "@/components/sections/RSVPSection"
import { GiftSection } from "@/components/sections/GiftSection"
import { FooterSection } from "@/components/sections/FooterSection"

export default function Home() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-start w-full max-w-[480px] mx-auto bg-background shadow-2xl relative overflow-hidden">
      <HeroSection />
      <OpeningSection />
      <CountdownSection />
      <LoveStorySection />
      <EventSection />
      <GallerySection />
      <RSVPSection />
      <GiftSection />
      <FooterSection />
    </main>
  )
}
