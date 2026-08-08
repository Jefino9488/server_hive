"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export function WhyServerHive() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const rows = [
    {
      id: "01",
      category: "Infrastructure",
      old: "Expensive local hardware",
      new: "Ready-to-use scalable infrastructure",
    },
    {
      id: "02",
      category: "Performance",
      old: "Long compilation times",
      new: "Near-dedicated performance",
    },
    {
      id: "03",
      category: "Workspace",
      old: "Complex environment configuration",
      new: "Integrated browser IDE",
    },
    {
      id: "04",
      category: "Storage",
      old: "Manual artifact management",
      new: "Persistent ServerHive Drive",
    },
    {
      id: "05",
      category: "Maintenance",
      old: "Tedious server maintenance",
      new: "Automated deployment & testing",
    },
    {
      id: "06",
      category: "Observability",
      old: "Fragmented monitoring systems",
      new: "Unified ecosystem and monitoring",
    },
  ];

  const verticalLineVariants = {
    hidden: { scaleY: 0, opacity: 0 },
    visible: {
      scaleY: 1,
      opacity: 1,
      transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const textRevealVariants = {
    hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        delay: 0.3 + i * 0.05,
        duration: 0.5,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <section className="py-32 bg-bg-base relative" ref={containerRef}>
      <div className="container mx-auto px-6">
        <div className="mb-24 flex flex-col items-start max-w-5xl">
          <motion.div
            className="font-mono text-xs text-text-secondary uppercase tracking-[0.3em] mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.8 }}
          >
            [ Analysis: Legacy vs Modern Paradigm ]
          </motion.div>
          <motion.h2
            className="text-5xl md:text-7xl font-bold tracking-tight text-text-primary font-heading leading-[1.05] uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Stop maintaining.
            <br />
            Start <span className="text-mint">building.</span>
          </motion.h2>
        </div>

        <div className="relative border-t border-b border-border-strong overflow-hidden">
          <div className="absolute inset-0 flex pointer-events-none">
            <motion.div
              className="w-16 md:w-24 h-full border-r border-border-strong origin-top"
              variants={verticalLineVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            />
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2">
              <motion.div
                className="h-full border-r border-border-strong origin-top hidden md:block"
                variants={verticalLineVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              />
            </div>
          </div>

          <div className="relative flex text-xs font-mono uppercase tracking-widest text-text-secondary py-6">
            <div className="w-16 md:w-24 shrink-0 text-center">ID</div>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 px-8">
              <div>The Old Way</div>
              <div className="text-primary hidden md:block">ServerHive</div>
            </div>
          </div>

          <div className="relative flex flex-col">
            {rows.map((row, i) => (
              <motion.div
                key={row.id}
                className="group relative flex items-stretch border-t border-border-strong/50 hover:bg-bg-surface/30 transition-colors"
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <div className="w-16 md:w-24 shrink-0 flex items-center justify-center font-mono text-xs text-text-secondary border-r border-border-strong/50">
                  <motion.span custom={i} variants={textRevealVariants}>
                    {row.id}
                  </motion.span>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2">
                  <div className="p-6 md:p-8 flex flex-col justify-center border-b md:border-b-0 md:border-r border-border-strong/50">
                    <motion.span
                      custom={i + 1}
                      variants={textRevealVariants}
                      className="font-mono text-[10px] text-text-secondary/70 uppercase tracking-widest mb-2 block"
                    >
                      {row.category}
                    </motion.span>
                    <motion.span
                      custom={i + 2}
                      variants={textRevealVariants}
                      className="text-lg md:text-xl font-medium text-text-secondary line-through decoration-[#ff5f56]/50 decoration-2"
                    >
                      {row.old}
                    </motion.span>
                  </div>

                  <div className="p-6 md:p-8 flex items-center justify-between">
                    <div>
                      <motion.span
                        custom={i + 1}
                        variants={textRevealVariants}
                        className="font-mono text-[10px] text-mint/70 uppercase tracking-widest mb-2 md:hidden block"
                      >
                        ServerHive {row.category}
                      </motion.span>
                      <motion.span
                        custom={i + 3}
                        variants={textRevealVariants}
                        className="text-lg md:text-xl font-bold text-text-primary"
                      >
                        {row.new}
                      </motion.span>
                    </div>
                    <motion.div
                      custom={i + 4}
                      variants={textRevealVariants}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-mint transform -translate-x-4 group-hover:translate-x-0"
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
