"use client";

import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Blog() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const posts = [
    {
      id: "LOG-014",
      title: "Why AOSP Builds Need More Than Just CPU Cores",
      excerpt:
        "CPU is important, but disk I/O and RAM speed can bottleneck even the most powerful threadrippers. Here's how we architected ServerHive for optimal build performance.",
      date: "2026-08-12",
      category: "SYS.ENGINEERING",
      readTime: "04 MIN",
    },
    {
      id: "LOG-013",
      title: "Building Android ROMs Without Burning Through Your Laptop",
      excerpt:
        "Local compilation puts immense strain on developer hardware. Learn how shifting your build pipeline to the cloud extends the life of your hardware and speeds up development.",
      date: "2026-07-28",
      category: "SYS.WORKFLOW",
      readTime: "06 MIN",
    },
    {
      id: "LOG-012",
      title:
        "From Source Tree to OTA: Understanding the Android Build Pipeline",
      excerpt:
        "A deep dive into the steps involved in turning millions of lines of AOSP source code into a flashable update zip.",
      date: "2026-07-15",
      category: "AOSP.PIPELINE",
      readTime: "08 MIN",
    },
    {
      id: "LOG-011",
      title: "Why Persistent Build Storage Matters",
      excerpt:
        "Re-syncing source trees and losing ccache between builds costs hours. Discover why we built ServerHive Drive as a persistent storage layer.",
      date: "2026-06-30",
      category: "SYS.STORAGE",
      readTime: "05 MIN",
    },
  ];

  const headerVariants = {
    hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, filter: "blur(8px)", x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      filter: "blur(0px)",
      x: 0,
      transition: {
        delay: 0.1 + i * 0.1,
        duration: 0.6,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <div
      className="pt-32 pb-32 bg-bg-base min-h-screen relative overflow-hidden"
      ref={containerRef}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border-strong) 1px, transparent 1px), linear-gradient(90deg, var(--border-strong) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="mb-24"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={headerVariants}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-surface text-text-secondary font-medium text-[10px] font-mono mb-8 border border-border-strong tracking-widest uppercase">
            <Terminal className="w-3 h-3" />
            {"// Index: Technical Logs"}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-text-primary font-heading leading-[1.05] uppercase">
            Engineering
            <br />
            <span className="text-primary text-opacity-80">Chronicles.</span>
          </h1>
          <p className="text-lg text-text-secondary font-mono text-sm uppercase max-w-2xl leading-relaxed border-l-2 border-primary pl-4">
            Insights, technical deep-dives, and infrastructure updates directly
            from the ServerHive architecture team.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto border-t border-border-strong relative">
          <div className="hidden md:flex items-center text-[10px] font-mono uppercase tracking-widest text-text-muted py-4 border-b border-border-strong px-4">
            <div className="w-24 shrink-0">Log ID</div>
            <div className="w-40 shrink-0">Timestamp</div>
            <div className="w-48 shrink-0">Vector</div>
            <div className="flex-1">Directive</div>
            <div className="w-24 shrink-0 text-right">Metric</div>
          </div>

          <div className="flex flex-col">
            {posts.map((post, i) => (
              <motion.div
                key={post.id}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={rowVariants}
                className="group relative"
              >
                <Link
                  href="#"
                  className="block border-b border-border-strong/50 hover:bg-bg-surface/50 transition-colors"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />

                  <div className="flex flex-col md:flex-row md:items-center p-6 md:px-4 md:py-8 gap-4 md:gap-0">
                    <div className="flex md:hidden items-center justify-between text-[10px] font-mono uppercase tracking-widest text-text-muted mb-2">
                      <span className="text-primary">{post.id}</span>
                      <span>{post.date}</span>
                    </div>

                    <div className="hidden md:block w-24 shrink-0 font-mono text-[10px] text-text-secondary uppercase tracking-wider">
                      {post.id}
                    </div>

                    <div className="hidden md:block w-40 shrink-0 font-mono text-[10px] text-text-muted tracking-wider">
                      {post.date}
                    </div>

                    <div className="hidden md:block w-48 shrink-0 font-mono text-[10px] text-primary tracking-wider">
                      [{post.category}]
                    </div>

                    <div className="flex-1 pr-8">
                      <h2 className="text-xl md:text-2xl font-bold text-text-primary font-heading uppercase mb-2 group-hover:text-primary transition-colors line-clamp-2 md:line-clamp-1">
                        {post.title}
                      </h2>
                      <p className="text-sm text-text-secondary line-clamp-2 font-mono text-xs uppercase leading-relaxed opacity-70">
                        {post.excerpt}
                      </p>

                      <div className="flex md:hidden items-center gap-4 mt-4 text-[10px] font-mono uppercase tracking-widest text-text-muted">
                        <span className="text-primary">[{post.category}]</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <div className="hidden md:flex w-24 shrink-0 items-center justify-end gap-4">
                      <span className="font-mono text-[10px] text-text-muted tracking-widest">
                        {post.readTime}
                      </span>
                      <div className="w-8 h-8 rounded-full border border-border-strong flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all">
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
