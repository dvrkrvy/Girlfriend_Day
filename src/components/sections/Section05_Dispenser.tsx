"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles, RefreshCw, Heart, Check } from "lucide-react";
import { siteConfig } from "@/data/config";
import { BoyfriendPackage } from "@/types/config";

export const Section05_Dispenser: React.FC = () => {
  const [currentPackage, setCurrentPackage] = useState<BoyfriendPackage | null>(null);
  const [isDispensing, setIsDispensing] = useState(false);
  const [dispenseCount, setDispenseCount] = useState(0);

  const packages = siteConfig.boyfriendPackages;

  const handleDispense = () => {
    if (isDispensing) return;
    setIsDispensing(true);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * packages.length);
      setCurrentPackage(packages[randomIndex]);
      setIsDispensing(false);
      setDispenseCount((prev) => prev + 1);
    }, 700);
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
            boyfriend gashapon machine
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            need a boyfriend? <Gift className="w-6 h-6 inline-block text-pink-400 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* Machine Dispenser Interface */}
        <div className="w-full rounded-3xl p-6 bg-slate-900/85 backdrop-blur-xl border border-pink-500/30 shadow-2xl shadow-pink-950/60 flex flex-col items-center gap-6">
          {/* Machine Header Graphic */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/30 text-xs font-semibold text-pink-300">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>BOYFRIEND VENDING 3000</span>
            <span className="px-2 py-0.5 rounded-full bg-pink-500 text-white text-[10px] font-mono">
              #{dispenseCount}
            </span>
          </div>

          {/* Trigger Button */}
          <motion.button
            onClick={handleDispense}
            disabled={isDispensing}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full py-4 px-6 rounded-2xl font-outfit font-black text-base shadow-xl flex items-center justify-center gap-3 transition-all ${
              isDispensing
                ? "bg-slate-800 text-slate-400 cursor-not-allowed border border-white/10"
                : "bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white shadow-pink-500/40 border border-pink-300/40"
            }`}
          >
            {isDispensing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" /> DISPENSING LOOT...
              </>
            ) : (
              <>
                <Gift className="w-5 h-5 animate-bounce" /> GET YOUR BOYFRIEND 🎉
              </>
            )}
          </motion.button>

          {/* Dispensed Package Receipt Display */}
          <AnimatePresence mode="wait">
            {currentPackage ? (
              <motion.div
                key={currentPackage.id + "-" + dispenseCount}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", damping: 15 }}
                className="w-full rounded-2xl p-5 bg-gradient-to-b from-white/10 to-white/5 border border-pink-400/40 text-left space-y-4 shadow-lg"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[10px] font-bold tracking-wider uppercase font-mono">
                    {currentPackage.badge}
                  </span>
                  <span className="text-[10px] text-pink-300 font-mono flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-pink-400" /> INSTANT CLAIM
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white font-outfit">
                    YOU RECEIVED:
                  </h3>
                  <p className="text-sm font-semibold text-pink-300 font-outfit">
                    {currentPackage.name}
                  </p>
                </div>

                {/* Contents List */}
                <div className="space-y-2 pt-1">
                  {currentPackage.contents.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-xs text-slate-200 bg-black/30 p-2.5 rounded-xl border border-white/5"
                    >
                      <Check className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <p className="text-[10px] text-slate-400 text-center italic pt-1">
                  (Tap the button again to dispense another custom package!)
                </p>
              </motion.div>
            ) : (
              <div className="p-6 rounded-2xl border border-dashed border-white/15 w-full text-center text-xs text-slate-400 font-sans">
                Tap the button above to generate a randomized Boyfriend Package! 🎁
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
