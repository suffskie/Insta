"use client";

import { motion } from "framer-motion";

export default function BackgroundShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="animate-float absolute -top-24 -left-24 h-72 w-72 rounded-iphone bg-gradient-to-br from-blue-glow/30 to-transparent blur-3xl sm:h-96 sm:w-96"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="animate-float absolute -bottom-32 -right-16 h-80 w-80 rounded-iphone bg-gradient-to-tr from-blue-deep/40 to-transparent blur-3xl sm:h-[28rem] sm:w-[28rem]"
        style={{ animationDelay: "1.5s" }}
      />
      <div className="absolute inset-0 rounded-iphone border border-white/[0.03]" />
    </div>
  );
}
