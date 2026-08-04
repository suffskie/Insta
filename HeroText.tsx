"use client";

import { motion } from "framer-motion";

export default function HeroText() {
  return (
    <div className="mb-10">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-6 h-14 w-14 rounded-iphone-sm bg-gradient-to-br from-blue-soft to-blue-deep shadow-glow"
      />

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
      >
        Hi, Please drop{" "}
        <span className="bg-gradient-to-r from-blue-soft via-blue-glow to-blue-deep bg-clip-text text-transparent">
          ur insta
        </span>{" "}
        ya
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-3 text-sm text-white/40 sm:text-base"
      >
        Tulis username instagrammu ya
      </motion.p>
    </div>
  );
}
