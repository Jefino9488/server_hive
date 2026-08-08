"use client";
import { ArrowRight, Terminal } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function Hero() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return p + Math.floor(Math.random() * 5) + 1;
      });
    }, 150);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full bg-bg-base border-b border-border-strong overflow-hidden flex flex-col justify-center pt-32 pb-24">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden">
        <h1 className="text-[18vw] font-black text-text-primary/[0.03] tracking-tighter leading-none whitespace-nowrap">
          SERVERHIVE
        </h1>
      </div>

      <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] bg-primary/30 rounded-full filter blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-[30%] right-[-10%] w-[60vw] h-[40vw] bg-cyan/20 rounded-full filter blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[70vw] h-[50vw] bg-primary/20 rounded-full filter blur-[160px] pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col flex-1 justify-center gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -40, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-bold tracking-tight text-text-primary leading-[1.05] font-heading">
              Build faster.
              <br className="hidden md:block" /> Ship sooner.
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-5 flex flex-col justify-start pt-2 lg:pt-4 border-t-2 border-border-strong/80"
            initial={{ opacity: 0, y: 20, clipPath: "inset(100% 0 0 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-3 text-text-primary font-bold tracking-widest text-xs mb-8 uppercase">
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
              The ServerHive Difference
            </div>
            <p className="text-xl md:text-2xl text-text-secondary leading-snug font-medium mb-10 max-w-lg">
              Our isolated, high-core Linux environments enable unparalleled
              compilation speeds, radical transparency, and frictionless
              deployments.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <motion.button
                className="w-full sm:w-auto px-8 py-4 bg-text-primary text-bg-base font-bold rounded-lg hover:bg-text-secondary transition-colors flex items-center justify-center gap-2 uppercase tracking-wide text-sm"
                whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                Start your cluster <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                className="w-full sm:w-auto px-8 py-4 bg-bg-surface/50 border border-border-strong text-text-primary font-bold rounded-lg hover:bg-bg-surface transition-colors flex items-center justify-center gap-2 uppercase tracking-wide text-sm"
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255,255,255,0.05)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Terminal className="w-4 h-4 text-text-secondary" /> Read Docs
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="w-full max-w-5xl mx-auto mt-8 relative"
          initial={{ opacity: 0, scale: 0.95, rotateX: 10, y: 40 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            type: "spring",
            bounce: 0.4,
          }}
          style={{ perspective: 1000 }}
        >
          <div className="w-full bg-bg-base border border-border-strong rounded-2xl flex flex-col overflow-hidden relative z-10 shadow-sm">
            <div className="h-14 border-b border-border-strong flex items-center px-6 bg-bg-surface/40 shrink-0">
              <div className="flex gap-2.5">
                <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56]/90"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E]/90"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F]/90"></div>
              </div>
              <div className="mx-auto text-xs font-mono text-text-muted truncate px-4 flex items-center gap-2 tracking-wider">
                <Terminal className="w-3 h-3" /> build-node-01 — serverhive
              </div>
            </div>

            <div className="p-8 md:p-14 font-mono text-sm md:text-base leading-relaxed text-text-secondary flex flex-col min-h-[350px]">
              <div className="text-text-primary mb-8">
                <span className="text-primary font-bold">~</span> $ serverhive
                build android --target xaga --threads 64
              </div>
              <div className="mb-3">
                Initializing remote build environment...{" "}
                <span className="text-mint">✓</span>
              </div>
              <div className="mb-3">
                Allocating 64-core dedicated node...{" "}
                <span className="text-mint">✓</span>
              </div>
              <div className="mb-3">
                Syncing source tree... <span className="text-mint">✓</span>
              </div>
              <div className="mb-10 text-text-primary">
                Compiling AOSP (userdebug)...
              </div>

              <div className="flex items-center gap-6 mb-8 mt-auto">
                <div className="flex-1 h-1.5 bg-bg-surface overflow-hidden rounded-full border border-border-strong">
                  <div
                    className="h-full bg-gradient-to-r from-primary via-cyan to-mint transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="w-12 text-right text-text-primary font-bold tracking-widest">
                  {progress}%
                </div>
              </div>

              <div className="mt-auto">
                {progress >= 100 ? (
                  <div className="text-text-primary border-t border-border-strong pt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 animate-in fade-in duration-700">
                    <div>
                      Build completed successfully in{" "}
                      <span className="text-mint font-bold">12m 45s</span>
                    </div>
                    <div className="px-5 py-2.5 bg-mint/10 border border-mint/30 text-mint text-xs uppercase tracking-widest font-bold rounded-xl">
                      Artifacts Ready
                    </div>
                  </div>
                ) : (
                  <div className="text-text-muted border-t border-border-strong pt-6">
                    Building framework-res.apk (thread 32/64)...
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
