"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "@/data/config";
import { useRelationship } from "@/app/page";

export const Section11_SeriousLetter: React.FC = () => {
  const { isOfficial } = useRelationship();
  const { heading, subheading, paragraphs } = siteConfig.seriousLetter;

  const getText = (text: string) => {
    if (!isOfficial) return text;
    return text.replace(/favorite person/gi, "girlfriend");
  };

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-20 text-center relative z-10">
      <div className="w-full max-w-sm flex flex-col items-center gap-8">
        {/* Minimalist Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="space-y-2"
        >
          <span className="text-pink-300/80 font-outfit text-xs tracking-widest uppercase font-medium">
            {subheading}
          </span>
          <h2 className="text-4xl font-light text-white font-outfit tracking-tight">
            {heading}
          </h2>
          <div className="w-12 h-0.5 bg-pink-400/40 mx-auto mt-3 rounded-full" />
        </motion.div>

        {/* Quiet, Elegant Letter Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="w-full rounded-3xl p-7 bg-slate-950/70 backdrop-blur-md border border-pink-500/20 shadow-2xl text-left space-y-5 text-slate-200 text-sm font-sans leading-relaxed"
        >
          {paragraphs.map((p, idx) => (
            <p key={idx} className="first-letter:text-lg first-letter:font-bold first-letter:text-pink-300">
              {getText(p)}
            </p>
          ))}

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="font-handwriting text-2xl text-pink-300 font-bold">
              Forever yours, {siteConfig.boyfriendName}
            </span>
            <Heart className="w-5 h-5 fill-pink-500 text-pink-500 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
