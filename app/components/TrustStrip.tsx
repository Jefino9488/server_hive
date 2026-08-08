import { Activity } from "lucide-react";

export function TrustStrip() {
  const capabilities = [
    "HIGH-CORE BUILDS",
    "ISOLATED LINUX",
    "NVME STORAGE",
    "REAL-TIME METRICS",
    "BROWSER IDE",
    "AUTOMATED CI/CD",
    "REMOTE ADB",
    "ZERO FRICTION",
  ];

  return (
    <section className="border-b border-border-strong bg-bg-base flex flex-col">
      <div className="w-full border-b border-border-strong/50 py-3 px-6 flex justify-between items-center text-[10px] md:text-xs font-mono text-text-muted uppercase tracking-[0.2em]">
        <span>System Capabilities // Manifest</span>
        <span className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-mint"></div> Status: Online
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 w-full">
        {capabilities.map((cap, i) => (
          <div
            key={i}
            className={`flex flex-col gap-4 justify-between text-xs md:text-sm font-bold text-text-primary tracking-widest uppercase border-border-strong/50 p-6 md:p-8 
            ${i % 4 !== 3 ? "md:border-r" : ""} 
            ${i % 2 !== 1 ? "border-r" : ""}
            ${i < 4 ? "border-b" : ""} 
            hover:bg-bg-surface hover:text-primary transition-colors cursor-crosshair group`}
          >
            <div className="flex justify-between items-start w-full">
              <span className="text-text-muted font-mono opacity-50 text-[10px] group-hover:text-primary transition-colors">
                0{i + 1}
              </span>
              <Activity className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span>{cap}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
