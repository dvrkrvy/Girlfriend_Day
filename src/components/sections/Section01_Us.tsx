"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Star } from "lucide-react";
import { siteConfig } from "@/data/config";
import Image from "next/image";
import { useRelationship } from "@/app/page";

export const Section01_Us: React.FC = () => {
  const { isOfficial } = useRelationship();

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
          <span className="text-pink-300 font-outfit text-sm tracking-wider uppercase font-semibold">
            oh yeah...
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            that&apos;s us. <span className="text-pink-400">✨</span>
          </h2>
        </motion.div>

        {/* Beautiful Glowing Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, rotate: -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden p-3 bg-gradient-to-b from-pink-500/20 via-purple-500/10 to-transparent border border-pink-400/30 shadow-2xl shadow-pink-950/60"
        >
          {/* Main Photo */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner">
            <img
              src={siteConfig.couplePhoto}
              alt="Us together"
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Sticker overlay on photo */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[11px] font-medium text-pink-200 border border-pink-500/30 flex items-center gap-1.5">
                <Heart className="w-3 h-3 fill-pink-400 text-pink-400" />
                {siteConfig.girlfriendName} & {siteConfig.boyfriendName}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-pink-300 font-mono">
                ♥ {siteConfig.anniversaryDate}
              </span>
            </div>
          </div>

          {/* Decorative Sparkles */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute -top-2 -right-2 text-amber-300 p-2 bg-slate-900/90 rounded-full border border-amber-300/30 shadow-lg"
          >
            <Sparkles className="w-5 h-5" />
          </motion.div>
        </motion.div>

        {/* Captions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-3 pt-2"
        >
          <p className="text-lg font-medium text-pink-100 font-outfit leading-snug">
            “my favorite picture of my {isOfficial ? 'girlfriend' : 'favorite person'}.”
          </p>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              and somehow this idiot became my {isOfficial ? 'girlfriend' : 'fav person'}. <br />
              <span className="text-pink-300 font-semibold font-handwriting text-base">best thing to ever happen to me. ♡</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
