"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Heart, Sparkles, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/config";

export const Section07_Scrapbook: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const photos = siteConfig.girlfriendPhotos;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-5 py-16 text-center relative z-10">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-1"
        >
          <span className="text-pink-300 font-outfit text-xs tracking-widest uppercase font-semibold">
            digital memory book
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            her scrapbook. <Camera className="w-6 h-6 inline-block text-pink-400 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* Stacked Polaroid Experience */}
        <div className="w-full relative min-h-[380px] flex items-center justify-center pt-2">
          <AnimatePresence mode="wait">
            {photos.map((photo, idx) => {
              if (idx !== activeIndex) return null;

              return (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.88, rotate: photo.rotation * 2 }}
                  animate={{ opacity: 1, scale: 1, rotate: photo.rotation }}
                  exit={{ opacity: 0, scale: 0.88, rotate: -photo.rotation * 2 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative w-full polaroid-frame p-4 rounded-xl shadow-2xl flex flex-col gap-3 text-left"
                >
                  {/* Washi Tape Graphic Header */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 washi-tape rounded-sm rotate-[-2deg] z-20" />

                  {/* Photo Container */}
                  <div className="relative w-full aspect-[4/5] rounded-md overflow-hidden bg-slate-900 shadow-inner">
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-full object-cover"
                    />

                    {/* Sticker Badge overlay */}
                    {photo.sticker && (
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-pink-500 text-white text-[10px] font-bold shadow-md font-outfit">
                        {photo.sticker}
                      </span>
                    )}

                    {photo.location && (
                      <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] text-pink-200 border border-white/20 flex items-center gap-1 font-mono">
                        <MapPin className="w-3 h-3 text-pink-400" /> {photo.location}
                      </span>
                    )}
                  </div>

                  {/* Handwritten Annotation Caption */}
                  <div className="pt-1 flex items-center justify-between">
                    <span className="text-2xl font-bold font-handwriting text-slate-800 tracking-wide">
                      “{photo.caption}”
                    </span>
                    <Heart className="w-5 h-5 fill-pink-500 text-pink-500 shrink-0" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Carousel Stepper Buttons */}
        <div className="w-full flex items-center justify-between gap-4 pt-2">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-slate-900/80 border border-white/10 text-pink-300 hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-mono text-pink-200 font-bold tracking-widest">
            {activeIndex + 1} / {photos.length}
          </span>

          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-slate-900/80 border border-white/10 text-pink-300 hover:bg-slate-800 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
