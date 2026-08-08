import { Server, Activity, Database, Cloud, Terminal, HardDrive, Zap, Rocket, ShieldCheck } from 'lucide-react';

export function BentoGrid() {
  return (
    <section className="py-24 bg-bg-base border-t border-border-strong relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-surface text-text-secondary font-medium text-xs mb-6 border border-border-strong tracking-widest uppercase">
            Platform Capabilities
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-text-primary font-heading leading-tight">
            Infrastructure that gets out of your way.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed">
            A complete ecosystem of tools designed to remove friction from your development pipeline. Scale from lightweight environments to high-core build machines instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(320px,_auto)]">
          
          {/* Card 1: Dashboard Preview (Large 2x2 span) */}
          <div className="lg:col-span-2 lg:row-span-2 md:col-span-2 md:row-span-2 bg-bg-base/40 backdrop-blur-md border border-border-strong/50 rounded-3xl overflow-hidden group hover:border-primary/50 transition-colors flex flex-col relative">
            <div className="p-8 z-10 relative">
              <h3 className="text-2xl font-bold text-text-primary font-heading mb-3 group-hover:text-primary transition-colors">Unified Control Plane</h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-md mb-8">
                Monitor CPU, RAM, storage, system health, and build progress across all your dedicated nodes from a single dashboard.
              </p>
            </div>
            
            <div className="mt-auto px-4 sm:px-8 pb-4 sm:pb-8 relative z-10 w-full opacity-90 group-hover:opacity-100 transition-opacity">
              <div className="bg-bg-surface/60 backdrop-blur-xl border border-border-strong/50 rounded-t-3xl shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border-strong bg-bg-base/50">
                  <div className="text-xs font-bold text-text-muted flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-mint animate-pulse" />
                    Build Node Connected
                  </div>
                  <div className="text-xs font-bold text-text-primary">AOSP / xaga</div>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="flex justify-between items-end mb-4 sm:mb-6">
                    <div>
                      <div className="text-text-secondary text-[10px] sm:text-xs uppercase tracking-wider font-bold mb-1">Compiling framework</div>
                      <div className="text-xl sm:text-2xl font-mono font-bold text-primary">82%</div>
                    </div>
                  </div>
                  <div className="w-full h-1 bg-border-strong overflow-hidden mb-4 sm:mb-6">
                    <div className="h-full bg-primary w-[82%]" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-text-muted text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 mb-1">
                        <Activity className="w-3 h-3" /> CPU
                      </div>
                      <div className="text-text-primary font-mono text-sm font-bold">78%</div>
                    </div>
                    <div>
                      <div className="text-text-muted text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 mb-1">
                        <Server className="w-3 h-3" /> RAM
                      </div>
                      <div className="text-text-primary font-mono text-sm font-bold">11.4 GB</div>
                    </div>
                    <div>
                      <div className="text-text-muted text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 mb-1">
                        <Database className="w-3 h-3" /> DISK
                      </div>
                      <div className="text-text-primary font-mono text-sm font-bold">214 GB</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-primary/5 blur-[100px] pointer-events-none group-hover:bg-primary/10 transition-colors"></div>
          </div>
          
          {/* Card 2: AOSP Terminal (Wide 2x1 span) */}
          <div className="lg:col-span-2 md:col-span-2 lg:row-span-1 bg-bg-base/40 backdrop-blur-md border border-border-strong/50 rounded-3xl overflow-hidden group hover:border-cyan/50 transition-colors flex flex-col sm:flex-row relative">
            <div className="p-8 sm:w-1/2 z-10 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-text-primary font-heading mb-3 group-hover:text-cyan transition-colors">Heavy Workloads</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                ServerHive provides powerful Linux build environments designed for large Android source trees and demanding compilation workflows.
              </p>
            </div>
            
            <div className="sm:w-1/2 relative min-h-[200px] border-t sm:border-t-0 sm:border-l border-border-strong/50 bg-[#17151F]/80 backdrop-blur-md">
              <div className="absolute inset-0 p-6 font-mono text-[11px] leading-relaxed overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-1.5 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                  <div className="ml-2 text-[#8F8CA8]">serverhive@build-node</div>
                </div>
                <div className="text-white mb-2"><span className="text-cyan font-bold">$</span> mka bacon</div>
                <div className="text-[#8F8CA8] mb-1">[ 42%] Building Android framework</div>
                <div className="text-[#8F8CA8] mb-1">[ 67%] Compiling vendor components</div>
                <div className="text-[#8F8CA8] mb-1">[ 84%] Packaging system image</div>
                <div className="text-[#8F8CA8] mb-2">[ 96%] Creating target files</div>
                <div className="text-mint font-bold">[100%] Build completed</div>
              </div>
            </div>
          </div>

          {/* Card 3: Storage (Square 1x1 span) */}
          <div className="bg-bg-base/40 backdrop-blur-md border border-border-strong/50 rounded-3xl p-8 group hover:border-violet/50 transition-colors flex flex-col relative overflow-hidden">
            <div className="w-12 h-12 bg-bg-surface/50 border border-border-strong/50 rounded-2xl flex items-center justify-center mb-6 text-violet group-hover:scale-110 transition-transform">
              <HardDrive className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-text-primary font-heading mb-3">ServerHive Drive</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              High-speed, persistent storage for build artifacts, ROMs, source archives, and development assets.
            </p>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-violet/10 blur-[50px] pointer-events-none group-hover:bg-violet/20 transition-colors"></div>
          </div>

          {/* Card 4: CI/CD (Square 1x1 span) */}
          <div className="bg-bg-base/40 backdrop-blur-md border border-border-strong/50 rounded-3xl p-8 group hover:border-pink/50 transition-colors flex flex-col relative overflow-hidden">
            <div className="w-12 h-12 bg-bg-surface/50 border border-border-strong/50 rounded-2xl flex items-center justify-center mb-6 text-pink group-hover:scale-110 transition-transform">
              <Rocket className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-text-primary font-heading mb-3">Automated Pipeline</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Automatically deploy completed builds and artifacts directly to GoFile, Telegram, or custom webhooks.
            </p>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-pink/10 blur-[50px] pointer-events-none group-hover:bg-pink/20 transition-colors"></div>
          </div>
          

        </div>
      </div>
    </section>
  );
}
