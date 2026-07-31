"use client";

import React, { useState, useEffect, useRef, createContext, useContext } from "react";
import { PhotoBackground } from "@/components/PhotoBackground";
import { NavigationHeader } from "@/components/NavigationHeader";
import { AudioPlayer } from "@/components/AudioPlayer";

import { Section00_Opening } from "@/components/sections/Section00_Opening";
import { Section01_Us } from "@/components/sections/Section01_Us";
import { Section02_Her } from "@/components/sections/Section02_Her";
import { Section03_Quiz } from "@/components/sections/Section03_Quiz";
import { Section04_Reasons } from "@/components/sections/Section04_Reasons";
import { Section05_Dispenser } from "@/components/sections/Section05_Dispenser";
import { Section06_OpenWhen } from "@/components/sections/Section06_OpenWhen";
import { Section07_Scrapbook } from "@/components/sections/Section07_Scrapbook";
import { Section08_BucketList } from "@/components/sections/Section08_BucketList";
import { Section09_Achievements } from "@/components/sections/Section09_Achievements";
import { Section10_EmergencySupport } from "@/components/sections/Section10_EmergencySupport";
import { Section11_SeriousLetter } from "@/components/sections/Section11_SeriousLetter";
import { Section12_Finale } from "@/components/sections/Section12_Finale";

export const RelationshipContext = createContext<{
  isOfficial: boolean;
  setIsOfficial: (val: boolean) => void;
}>({ isOfficial: false, setIsOfficial: () => {} });

export const useRelationship = () => useContext(RelationshipContext);

export default function Home() {
  const [isOfficial, setIsOfficial] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      sectionRefs.current.forEach((ref, index) => {
        if (!ref) return;
        const top = ref.offsetTop;
        const height = ref.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setCurrentSection(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const target = sectionRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setCurrentSection(index);
    }
  };

  return (
    <RelationshipContext.Provider value={{ isOfficial, setIsOfficial }}>
      <main className="relative min-h-screen bg-[#09070f] text-[#fffdfa] flex flex-col items-center justify-start overflow-x-hidden">
      {/* Dynamic Persistent Photo Background Layer */}
      <PhotoBackground currentSection={currentSection} />

      {/* Floating Navigation Header & Progress Indicator */}
      <NavigationHeader
        currentSection={currentSection}
        totalSections={12}
        onSelectSection={scrollToSection}
      />

      {/* Persistent Audio Music Control */}
      <AudioPlayer />

      {/* Mobile Frame Container (Max 430px wide portrait orientation target) */}
      <div className="w-full max-w-md mx-auto relative z-10 flex flex-col items-center">
        {/* Section 00 - Opening */}
        <section
          ref={(el) => { sectionRefs.current[0] = el; }}
          id="section-00"
          className="w-full"
        >
          <Section00_Opening onStart={() => scrollToSection(1)} />
        </section>

        {/* Section 01 - Us */}
        <section
          ref={(el) => { sectionRefs.current[1] = el; }}
          id="section-01"
          className="w-full"
        >
          <Section01_Us />
        </section>

        {/* Section 02 - Her */}
        <section
          ref={(el) => { sectionRefs.current[2] = el; }}
          id="section-02"
          className="w-full"
        >
          <Section02_Her />
        </section>

        {/* Section 03 - Quiz */}
        <section
          ref={(el) => { sectionRefs.current[3] = el; }}
          id="section-03"
          className="w-full"
        >
          <Section03_Quiz />
        </section>

        {/* Section 04 - 30 Things */}
        <section
          ref={(el) => { sectionRefs.current[4] = el; }}
          id="section-04"
          className="w-full"
        >
          <Section04_Reasons />
        </section>

        {/* Section 05 - Boyfriend Dispenser */}
        <section
          ref={(el) => { sectionRefs.current[5] = el; }}
          id="section-05"
          className="w-full"
        >
          <Section05_Dispenser />
        </section>

        {/* Section 06 - Open When */}
        <section
          ref={(el) => { sectionRefs.current[6] = el; }}
          id="section-06"
          className="w-full"
        >
          <Section06_OpenWhen />
        </section>

        {/* Section 07 - Scrapbook */}
        <section
          ref={(el) => { sectionRefs.current[7] = el; }}
          id="section-07"
          className="w-full"
        >
          <Section07_Scrapbook />
        </section>

        {/* Section 08 - Bucket List */}
        <section
          ref={(el) => { sectionRefs.current[8] = el; }}
          id="section-08"
          className="w-full"
        >
          <Section08_BucketList />
        </section>

        {/* Section 09 - Achievements */}
        <section
          ref={(el) => { sectionRefs.current[9] = el; }}
          id="section-09"
          className="w-full"
        >
          <Section09_Achievements />
        </section>

        {/* Section 10 - When You Need Me */}
        <section
          ref={(el) => { sectionRefs.current[10] = el; }}
          id="section-10"
          className="w-full"
        >
          <Section10_EmergencySupport />
        </section>

        {/* Section 11 - Serious Letter */}
        <section
          ref={(el) => { sectionRefs.current[11] = el; }}
          id="section-11"
          className="w-full"
        >
          <Section11_SeriousLetter />
        </section>

        {/* Section 12 - Finale */}
        <section
          ref={(el) => { sectionRefs.current[12] = el; }}
          id="section-12"
          className="w-full"
        >
          <Section12_Finale onRestart={() => scrollToSection(0)} />
        </section>
      </div>
      </main>
    </RelationshipContext.Provider>
  );
}
