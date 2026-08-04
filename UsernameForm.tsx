"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { isValidInstagramUsername } from "@/lib/validate";

type Status = "idle" | "loading" | "success" | "error";

export default function UsernameForm() {
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!username.trim()) {
      setStatus("error");
      setErrorMsg("Jangan kosong dong, isi username Instagrammu dulu ya.");
      return;
    }

    if (!isValidInstagramUsername(username)) {
      setStatus("error");
      setErrorMsg("Format username tidak valid. Tanpa spasi, contoh: @namamu");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMsg(data.message || "Gagal mengirim, coba lagi ya.");
        return;
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg("Terjadi kesalahan jaringan. Coba lagi ya.");
    }
  }

  const isLoading = status === "loading";
  const isSuccess = status === "success";

  return (
    <div className="w-full max-w-md">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative overflow-hidden rounded-iphone bg-grad-card border border-white/10 shadow-card px-8 py-12 text-center backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 18 }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-soft to-blue-deep shadow-glow"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-2xl font-semibold tracking-tight"
            >
              Terima kasih maniez
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-2 text-sm text-white/50"
            >
              Username kamu sudah diterima.
            </motion.p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-iphone bg-grad-card border border-white/10 shadow-card px-6 py-8 sm:px-8 sm:py-10 backdrop-blur-xl"
          >
            <label
              htmlFor="username"
              className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/40"
            >
              Username Instagram
            </label>

            <div className="relative">
              <input
                id="username"
                name="username"
                type="text"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                disabled={isLoading}
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="@username"
                className="w-full rounded-iphone-sm border border-white/10 bg-black/40 px-5 py-4 text-base text-white placeholder-white/30 outline-none transition focus:border-blue-glow/60 focus:bg-black/60 disabled:opacity-50"
              />
            </div>

            <AnimatePresence>
              {status === "error" && errorMsg && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 text-sm text-red-400"
                >
                  {errorMsg}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={!isLoading ? { scale: 1.02 } : undefined}
              whileTap={!isLoading ? { scale: 0.97 } : undefined}
              className="relative mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-iphone-sm bg-gradient-to-r from-blue-deep via-blue-glow to-blue-soft px-6 py-4 text-sm font-semibold tracking-wide text-white shadow-glow transition disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                  />
                  Mengirim...
                </>
              ) : (
                "Kirim"
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
