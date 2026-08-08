"use client";
import { Server, Activity, Database, HardDrive, Rocket } from "lucide-react";
import { motion } from "framer-motion";

export function BentoGrid() {
  return (
    <section className="py-24 bg-bg-base border-b border-border-strong relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-3xl mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-surface text-text-secondary font-medium text-[10px] font-mono mb-6 border border-border-strong tracking-widest uppercase">
            {"// Module: Capabilities"}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-text-primary font-heading leading-tight uppercase">
            Raw power.
            <br />
            Zero friction.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed font-mono text-sm uppercase max-w-xl">
            A COMPLETE ECOSYSTEM DESIGNED TO REMOVE BOTTLENECKS FROM YOUR
            DEVELOPMENT PIPELINE.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(320px,_auto)]">
          <motion.div
            className="lg:col-span-2 lg:row-span-2 md:col-span-2 md:row-span-2 bg-[#050505] border border-border-strong overflow-hidden group hover:border-primary transition-colors flex flex-col relative"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute top-0 right-0 p-4 text-[150px] font-black text-white/10 leading-none pointer-events-none select-none tracking-tighter -mt-8 -mr-4 group-hover:text-primary/10 transition-colors">
              01
            </div>

            <div className="p-8 z-10 relative">
              <h3 className="text-2xl font-bold text-white font-heading mb-3 uppercase group-hover:text-primary transition-colors">
                Unified Control
              </h3>
              <p className="text-sm text-gray-400 font-mono uppercase max-w-sm mb-8 leading-relaxed">
                Monitor CPU, RAM, storage, and build progress across all
                dedicated nodes from a single dashboard.
              </p>
            </div>

            <div className="mt-auto px-4 sm:px-8 pb-4 sm:pb-8 relative z-10 w-full opacity-90 group-hover:opacity-100 transition-opacity">
              <div className="bg-bg-base border border-border-strong shadow-none overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border-strong bg-bg-surface">
                  <div className="text-[10px] font-bold text-text-muted font-mono flex items-center gap-2 uppercase">
                    <span className="w-1.5 h-1.5 bg-mint" />
                    Node Connected
                  </div>
                  <div className="text-[10px] font-bold text-text-primary font-mono uppercase">
                    AOSP / xaga
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="flex justify-between items-end mb-4 sm:mb-6">
                    <div>
                      <div className="text-text-secondary text-[10px] uppercase font-mono font-bold mb-1">
                        Compiling framework
                      </div>
                      <div className="text-xl sm:text-3xl font-mono font-bold text-primary tracking-tighter">
                        82%
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-1 bg-bg-surface overflow-hidden mb-4 sm:mb-6 border border-border-strong">
                    <div className="h-full bg-primary w-[82%]" />
                  </div>
                  <div className="grid grid-cols-3 gap-4 border-t border-border-strong pt-4">
                    <div>
                      <div className="text-text-muted text-[10px] font-bold font-mono uppercase flex items-center gap-1 mb-1">
                        <Activity className="w-3 h-3" /> CPU
                      </div>
                      <div className="text-text-primary font-mono text-sm font-bold">
                        78%
                      </div>
                    </div>
                    <div>
                      <div className="text-text-muted text-[10px] font-bold font-mono uppercase flex items-center gap-1 mb-1">
                        <Server className="w-3 h-3" /> RAM
                      </div>
                      <div className="text-text-primary font-mono text-sm font-bold">
                        11.4 GB
                      </div>
                    </div>
                    <div>
                      <div className="text-text-muted text-[10px] font-bold font-mono uppercase flex items-center gap-1 mb-1">
                        <Database className="w-3 h-3" /> DISK
                      </div>
                      <div className="text-text-primary font-mono text-sm font-bold">
                        214 GB
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-2 md:col-span-2 lg:row-span-1 bg-[#050505] border border-border-strong overflow-hidden group hover:border-cyan transition-colors flex flex-col sm:flex-row relative"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute top-0 right-0 p-4 text-[100px] font-black text-white/10 leading-none pointer-events-none select-none tracking-tighter -mt-4 -mr-2 group-hover:text-cyan/10 transition-colors z-20">
              02
            </div>

            <div className="p-8 sm:w-1/2 z-10 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-white font-heading mb-3 uppercase group-hover:text-cyan transition-colors">
                Heavy Workloads
              </h3>
              <p className="text-sm text-gray-400 font-mono uppercase leading-relaxed">
                Powerful Linux build environments designed for large Android
                source trees.
              </p>
            </div>

            <div className="sm:w-1/2 relative min-h-[200px] border-t sm:border-t-0 sm:border-l border-gray-800 bg-[#030303] z-10">
              <div className="absolute inset-0 p-6 font-mono text-[10px] uppercase leading-relaxed overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-2">
                  <div className="w-2 h-2 bg-white"></div>
                  <div className="text-gray-500">term // build-node</div>
                </div>
                <div className="text-white mb-2">
                  <span className="text-cyan font-bold mr-2">&gt;</span> mka
                  bacon
                </div>
                <div className="text-gray-500 mb-1">
                  [ 42%] Building Android framework
                </div>
                <div className="text-gray-500 mb-1">
                  [ 67%] Compiling vendor components
                </div>
                <div className="text-gray-500 mb-1">
                  [ 84%] Packaging system image
                </div>
                <div className="text-gray-500 mb-2">
                  [ 96%] Creating target files
                </div>
                <div className="text-mint font-bold bg-mint/10 inline-block px-1">
                  [100%] Build completed
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-[#050505] border border-border-strong p-8 group hover:border-violet transition-colors flex flex-col justify-between relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute top-0 right-0 p-4 text-[80px] font-black text-white/10 leading-none pointer-events-none select-none tracking-tighter -mt-2 -mr-2 group-hover:text-violet/10 transition-colors z-0">
              03
            </div>
            <div className="w-10 h-10 border border-gray-800 bg-[#0a0a0a] flex items-center justify-center mb-6 text-gray-500 group-hover:text-violet group-hover:border-violet transition-colors z-10">
              <HardDrive className="w-4 h-4" />
            </div>
            <div className="z-10">
              <h3 className="text-lg font-bold text-white font-heading mb-3 uppercase group-hover:text-violet transition-colors">
                ServerHive Drive
              </h3>
              <p className="text-[10px] font-mono text-gray-400 uppercase leading-relaxed">
                High-speed persistent storage for artifacts, ROMs, and assets.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-[#050505] border border-border-strong p-8 group hover:border-pink transition-colors flex flex-col justify-between relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute top-0 right-0 p-4 text-[80px] font-black text-white/10 leading-none pointer-events-none select-none tracking-tighter -mt-2 -mr-2 group-hover:text-pink/10 transition-colors z-0">
              04
            </div>
            <div className="w-10 h-10 border border-gray-800 bg-[#0a0a0a] flex items-center justify-center mb-6 text-gray-500 group-hover:text-pink group-hover:border-pink transition-colors z-10">
              <Rocket className="w-4 h-4" />
            </div>
            <div className="z-10">
              <h3 className="text-lg font-bold text-white font-heading mb-3 uppercase group-hover:text-pink transition-colors">
                Automated Pipeline
              </h3>
              <p className="text-[10px] font-mono text-gray-400 uppercase leading-relaxed">
                Deploy completed builds directly to Telegram or webhooks.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
