"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartHandshake, X, Mic, Square, Sparkles, Heart, Loader2 } from "lucide-react";
import { siteConfig } from "@/data/config";
import { SupportOption } from "@/types/config";

export const Section10_EmergencySupport: React.FC = () => {
  const [selectedSupport, setSelectedSupport] = useState<SupportOption | null>(null);
  
  // Voice Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const supportOptions = siteConfig.supportOptions;

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };
      
      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await uploadVoiceNote(audioBlob);
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      fetch('/api/track', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: "Started recording voice note" }) 
      }).catch(() => {});
    } catch (err) {
      console.error("Microphone error:", err);
      setNotification("Please allow mic access to record.");
      setTimeout(() => setNotification(null), 4000);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const uploadVoiceNote = async (blob: Blob) => {
    setIsUploading(true);
    const formData = new FormData();
    formData.append('audio', blob, 'voicenote.webm');
    try {
      await fetch('/api/upload-voice', { method: 'POST', body: formData });
      fetch('/api/track', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: "Sent Voice Note to Ray!" }) 
      }).catch(() => {});
      setNotification("Voice note sent to Ray! ❤️");
    } catch (err) {
      console.error(err);
      setNotification("Failed to send voice note. 😢");
    }
    setIsUploading(false);
    setTimeout(() => setNotification(null), 4000);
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
            boyfriend hotline
          </span>
          <h2 className="text-3xl font-extrabold text-white font-outfit tracking-tight">
            when you need me. <HeartHandshake className="w-6 h-6 inline-block text-pink-400 ml-1 mb-1" />
          </h2>
        </motion.div>

        {/* Support Buttons Grid */}
        <div className="grid grid-cols-2 gap-3 w-full">
          {supportOptions.map((opt, idx) => (
            <motion.button
              key={opt.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedSupport(opt);
                fetch('/api/track', { 
                  method: 'POST', 
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ action: "Clicked Emergency Support", details: { option: opt.label } }) 
                }).catch(() => {});
              }}
              className="p-4 rounded-2xl bg-slate-900/85 backdrop-blur-xl border border-pink-500/30 shadow-lg hover:border-pink-400 flex flex-col items-center justify-center gap-2 text-center group transition-all min-h-[100px]"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">
                {opt.emoji}
              </span>
              <span className="text-xs font-bold text-white font-outfit leading-tight">
                {opt.label}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Voice Note Recorder Widget */}
        <div className="w-full rounded-2xl p-4 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-pink-400/40 flex items-center justify-between shadow-xl mt-2 relative overflow-hidden">
          
          <AnimatePresence>
            {notification && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute inset-0 z-20 bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-4 rounded-2xl"
              >
                <p className="text-sm font-bold text-pink-300 font-outfit text-center">
                  {notification}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {isRecording && (
            <motion.div 
              className="absolute inset-0 bg-red-500/10 pointer-events-none"
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          )}

          <div className="flex items-center gap-3 text-left relative z-10">
            <div className={`w-10 h-10 rounded-full text-white flex items-center justify-center shrink-0 shadow-md ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-pink-500'}`}>
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white font-outfit">
                {isRecording ? "recording message..." : "send a voice note to Ray"}
              </p>
              <p className="text-[10px] text-pink-200/80 font-mono">
                {isUploading ? "Uploading..." : (isRecording ? "Tap square to send" : "Tap mic to start")}
              </p>
            </div>
          </div>

          <button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isUploading}
            className={`p-2.5 rounded-full text-white transition-colors shadow-md shrink-0 relative z-10 ${
              isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-pink-500 hover:bg-pink-600'
            } ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isUploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isRecording ? (
              <Square className="w-4 h-4 fill-current" />
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Support Modal Popup */}
        <AnimatePresence>
          {selectedSupport && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-sm rounded-3xl bg-slate-900 border border-pink-500/40 text-white p-6 shadow-2xl flex flex-col items-center gap-4 text-center"
              >
                <button
                  onClick={() => setSelectedSupport(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-slate-300 hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="text-4xl p-3 bg-pink-500/20 rounded-2xl border border-pink-500/30">
                  {selectedSupport.emoji}
                </div>

                <h3 className="text-lg font-bold font-outfit text-pink-200">
                  {selectedSupport.label}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed font-sans bg-white/5 p-4 rounded-2xl border border-white/5">
                  {selectedSupport.message}
                </p>

                <button
                  onClick={() => {
                    const actionText = selectedSupport.actionText;
                    if (actionText === "Vent to me" || actionText === "Send Kiss") {
                      window.open("https://ig.me/m/raygottaslay", "_blank");
                    } else if (actionText === "Call Ray") {
                      window.location.href = "tel:+917847943875";
                    }
                    setSelectedSupport(null);
                  }}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold font-outfit shadow-lg shadow-pink-500/30"
                >
                  {selectedSupport.actionText || "Got it, I love you ❤️"}
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
