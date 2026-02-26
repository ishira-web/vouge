"use client"
import Navbar from "@/components/Navbar";
import Hero from "./Hero/Hero";
import WhyDifferent from "@/components/WhyDifferent";
import ProcessTimeline from "@/components/ProcessTimeline";
import Companies from "@/components/Companies";
import IdeasToReality from "@/components/IdeasToReality";
import LenisProvider from "@/components/LenisProvider";

export default function Home() {
  return (
    <LenisProvider>
      <div className="w-screen bg-[#0a0a0a]">

        <Navbar />

        {/* Hero — full viewport height */}
        <div className="h-screen overflow-hidden">
          <Hero />
        </div>

        {/* Why Different section */}
        <WhyDifferent />

        {/* Production process timeline */}
        <ProcessTimeline />

        {/* Why We Are Different features */}
        <Companies />

        {/* Ideas to Reality section */}
        <IdeasToReality />

      </div>
    </LenisProvider>
  );
}
