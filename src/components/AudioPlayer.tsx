"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Music, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/data/config";

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        // Track the action
        fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: "Started Background Music", details: { song: siteConfig.audio.songTitle } })
        }).catch(() => {});
      }).catch((err) => {
        console.warn("Audio play failed:", err);
      });
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 pointer-events-auto">
      <audio
        ref={audioRef}
        src={siteConfig.audio.songUrl}
        loop
        preload="auto"
      />

      <motion.div
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-900/85 backdrop-blur-lg border border-pink-500/30 text-pink-200 shadow-xl shadow-black/60"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button
          onClick={togglePlay}
          className="flex items-center gap-2 text-xs font-medium focus:outline-none"
        >
          {isPlaying ? (
            <div className="flex items-center gap-0.5 h-3.5">
              <span className="w-0.5 h-full bg-pink-400 animate-pulse" />
              <span className="w-0.5 h-2 bg-pink-300 animate-bounce" />
              <span className="w-0.5 h-3 bg-pink-500 animate-pulse" />
            </div>
          ) : (
            <Music className="w-3.5 h-3.5 text-pink-400" />
          )}

          <span className="font-outfit font-medium text-pink-100 text-xs">
            {isPlaying ? "♪ playing" : "♪ our song"}
          </span>
        </button>

        {isPlaying && (
          <button
            onClick={toggleMute}
            className="p-1 rounded-full hover:bg-white/10 text-pink-300"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        )}
      </motion.div>
    </div>
  );
};
