import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Blog() {
  const posts = [
    {
      title: "Why AOSP Builds Need More Than Just CPU Cores",
      excerpt: "CPU is important, but disk I/O and RAM speed can bottleneck even the most powerful threadrippers. Here's how we architected ServerHive for optimal build performance.",
      date: "August 12, 2026",
      category: "Engineering"
    },
    {
      title: "Building Android ROMs Without Burning Through Your Laptop",
      excerpt: "Local compilation puts immense strain on developer hardware. Learn how shifting your build pipeline to the cloud extends the life of your hardware and speeds up development.",
      date: "July 28, 2026",
      category: "Developer Workflow"
    },
    {
      title: "From Source Tree to OTA: Understanding the Android Build Pipeline",
      excerpt: "A deep dive into the steps involved in turning millions of lines of AOSP source code into a flashable update zip.",
      date: "July 15, 2026",
      category: "AOSP"
    },
    {
      title: "Why Persistent Build Storage Matters",
      excerpt: "Re-syncing source trees and losing ccache between builds costs hours. Discover why we built ServerHive Drive as a persistent storage layer.",
      date: "June 30, 2026",
      category: "Platform Updates"
    }
  ];

  return (
    <div className="pt-24 pb-32 bg-bg-base min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 border-b border-border-strong pb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-text-primary">
            Developer Infrastructure Blog
          </h1>
          <p className="text-lg text-text-secondary">
            Insights, technical deep-dives, and updates from the ServerHive engineering team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {posts.map((post, i) => (
            <article key={i} className="group bg-bg-surface border border-border-strong p-8 hover:bg-bg-elevated transition-colors cursor-pointer flex flex-col">
              <div className="flex items-center justify-between text-xs font-medium text-text-muted mb-4 pb-4 border-b border-border-subtle uppercase tracking-widest">
                <span className="text-text-primary">{post.category}</span>
                <span>{post.date}</span>
              </div>
              <h2 className="text-xl font-bold text-text-primary mb-3 group-hover:underline transition-all">
                {post.title}
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed mb-8 flex-grow">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-2 text-sm font-medium text-text-primary mt-auto">
                Read article <ArrowRight className="w-4 h-4" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
