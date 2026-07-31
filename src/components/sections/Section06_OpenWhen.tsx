"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X, Heart, Sparkles, Send } from "lucide-react";
import { siteConfig } from "@/data/config";
import { OpenWhenMessage } from "@/types/config";
import { useRelationship } from "@/app/page";

export const Section06_OpenWhen: React.FC = () => {
  const { isOfficial } = useRelationship();
  const [selectedLetter, setSelectedLetter] = useState<OpenWhenMessage | null>(null);

  const messages = siteConfig.openWhenMessages;

  const getLetterText = (text: string) => {
    if (!isOfficial) return text;
    return text.replace(/favorite person/gi, "girlfriend");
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
            personal letters for you
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            open when... <Mail className="w-6 h-6 inline-block text-pink-400 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* Envelope Grid */}
        <div className="grid grid-cols-1 gap-3.5 w-full">
          {messages.map((item, idx) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedLetter(item)}
              className="w-full p-4 rounded-2xl bg-gradient-to-r from-slate-900/90 via-purple-950/40 to-slate-900/90 backdrop-blur-md border border-pink-500/25 shadow-xl hover:border-pink-400/50 flex items-center justify-between text-left group transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform">
                  {item.emoji}
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-white font-outfit">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-sans">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-semibold border border-pink-500/30 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                READ →
              </div>
            </motion.button>
          ))}
        </div>

        {/* Letter Overlay Modal */}
        <AnimatePresence>
          {selectedLetter && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", damping: 20 }}
                className="relative w-full max-w-sm max-h-[85vh] overflow-y-auto no-scrollbar rounded-3xl bg-[#fffdfa] text-slate-900 p-6 shadow-2xl border-4 border-pink-200 flex flex-col justify-between"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedLetter(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Letter Content */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-pink-600 font-outfit text-xs font-bold uppercase tracking-wider">
                    <span>{selectedLetter.emoji}</span>
                    <span>{selectedLetter.title}</span>
                  </div>

                  <hr className="border-pink-200" />

                  <div className="font-sans text-sm text-slate-800 leading-relaxed whitespace-pre-line space-y-3 font-normal">
                    {getLetterText(selectedLetter.letter)}
                  </div>
                </div>

                {/* Wax Seal / Signature Footer */}
                <div className="pt-6 mt-4 border-t border-pink-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-md">
                      <Heart className="w-4 h-4 fill-white" />
                    </div>
                    <span className="text-xs font-bold text-pink-700 font-outfit">
                      With all my love, {siteConfig.boyfriendName}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedLetter(null)}
                    className="px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
