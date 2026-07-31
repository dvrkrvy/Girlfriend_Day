"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/config";

interface PhotoBackgroundProps {
  currentSection: number; // 0 to 12
  scrollYProgress?: number;
}

// Section specific background configuration
const sectionBgSettings: Record<number, { opacity: number; blur: number; brightness: number; scale: number }> = {
  0:  { opacity: 0.07, blur: 20, brightness: 0.7, scale: 1.05 },  // Opening
  1:  { opacity: 0.28, blur: 2,  brightness: 0.9, scale: 1.02 },  // Us
  2:  { opacity: 0.12, blur: 8,  brightness: 0.8, scale: 1.04 },  // Her Profile
  3:  { opacity: 0.06, blur: 16, brightness: 0.65, scale: 1.06 }, // Quiz
  4:  { opacity: 0.12, blur: 10, brightness: 0.75, scale: 1.04 }, // 30 Things
  5:  { opacity: 0.06, blur: 16, brightness: 0.65, scale: 1.06 }, // Boyfriend Dispenser
  6:  { opacity: 0.18, blur: 6,  brightness: 0.8, scale: 1.03 },  // Open When Envelopes
  7:  { opacity: 0.18, blur: 6,  brightness: 0.85, scale: 1.03 }, // Photo Scrapbook
  8:  { opacity: 0.10, blur: 12, brightness: 0.75, scale: 1.05 }, // Bucket List
  9:  { opacity: 0.06, blur: 16, brightness: 0.65, scale: 1.06 }, // Achievements
  10: { opacity: 0.18, blur: 8,  brightness: 0.8, scale: 1.03 },  // Emergency Support
  11: { opacity: 0.38, blur: 3,  brightness: 0.85, scale: 1.02 }, // Serious Letter
  12: { opacity: 0.68, blur: 0,  brightness: 0.95, scale: 1.08 }, // Finale
};

export const PhotoBackground: React.FC<PhotoBackgroundProps> = ({ currentSection }) => {
  const currentSettings = useMemo(() => {
    return sectionBgSettings[currentSection] || sectionBgSettings[0];
  }, [currentSection]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#09070f]">
      {/* Dynamic Photo Layer */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-out"
        style={{
          backgroundImage: `url(${siteConfig.couplePhoto})`,
          filter: `blur(${currentSettings.blur}px) brightness(${currentSettings.brightness})`,
        }}
        animate={{
          opacity: currentSettings.opacity,
          scale: currentSettings.scale,
        }}
        transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
      />

      {/* Dark & Pink Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09070f]/80 via-[#09070f]/60 to-[#09070f]/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-900/20 via-transparent to-transparent" />
      
      {/* Film Grain Noise SVG overlay */}
      <div 
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
};
