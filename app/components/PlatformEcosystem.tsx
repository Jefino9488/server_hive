export function PlatformEcosystem() {
  return (
    <section
      id="platform"
      className="py-24 md:py-32 relative bg-bg-base border-b border-border-strong"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-surface text-text-secondary font-medium text-xs mb-6 border border-border-strong tracking-widest uppercase">
            System Architecture
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-text-primary font-heading leading-tight uppercase">
            Everything between
            <br />
            code and release.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed font-mono text-sm uppercase">
            SERVERHIVE BRINGS INFRASTRUCTURE, ENVIRONMENTS, AND DEPLOYMENT INTO
            ONE COHESIVE ECOSYSTEM.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-bg-base border border-border-strong p-8 md:p-12 relative flex flex-col md:flex-row items-center justify-between gap-12 group hover:border-text-muted transition-colors">
            <div className="absolute top-0 left-0 w-4 h-4 border-b border-r border-border-strong"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-t border-l border-border-strong"></div>

            <div className="flex-1 w-full relative z-10">
              <div className="px-6 py-2 border border-border-strong bg-bg-surface text-text-primary font-bold tracking-widest uppercase text-[10px] mb-12 inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-primary"></span>
                ServerHive Core
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-border-strong/50 relative bg-bg-surface">
                <div className="flex flex-col bg-bg-base border-b sm:border-r border-border-strong/50 p-6 sm:p-8 hover:bg-bg-surface transition-colors cursor-crosshair">
                  <div className="text-text-primary font-bold mb-6 tracking-widest text-[10px] uppercase font-mono opacity-50">
                    / Develop
                  </div>
                  <div className="text-text-primary font-bold text-xl mb-1 uppercase tracking-wide">
                    CodeServer
                  </div>
                  <div className="text-xs text-text-secondary font-mono uppercase">
                    Browser IDE
                  </div>
                </div>

                <div className="flex flex-col bg-bg-base border-b border-border-strong/50 p-6 sm:p-8 hover:bg-bg-surface transition-colors cursor-crosshair">
                  <div className="text-text-primary font-bold mb-6 tracking-widest text-[10px] uppercase font-mono opacity-50">
                    / Build
                  </div>
                  <div className="text-text-primary font-bold text-xl mb-1 uppercase tracking-wide">
                    AOSP / CI
                  </div>
                  <div className="text-xs text-text-secondary font-mono uppercase">
                    Dedicated Compilation
                  </div>
                </div>

                <div className="flex flex-col bg-bg-base sm:border-r border-border-strong/50 p-6 sm:p-8 hover:bg-bg-surface transition-colors cursor-crosshair">
                  <div className="text-text-primary font-bold mb-6 tracking-widest text-[10px] uppercase font-mono opacity-50">
                    / Test
                  </div>
                  <div className="text-text-primary font-bold text-xl mb-1 uppercase tracking-wide">
                    Remote ADB
                  </div>
                  <div className="text-xs text-text-secondary font-mono uppercase">
                    Device Validation
                  </div>
                </div>

                <div className="flex flex-col bg-bg-base p-6 sm:p-8 hover:bg-bg-surface transition-colors cursor-crosshair">
                  <div className="text-text-primary font-bold mb-6 tracking-widest text-[10px] uppercase font-mono opacity-50">
                    / Deploy
                  </div>
                  <div className="text-text-primary font-bold text-xl mb-1 uppercase tracking-wide">
                    Drive & GoFile
                  </div>
                  <div className="text-xs text-text-secondary font-mono uppercase">
                    Artifact Storage
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden md:flex flex-col items-center justify-between h-64 border-l border-dashed border-border-strong pl-12 relative">
              <div className="w-3 h-3 bg-primary mb-2"></div>
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-widest rotate-90 whitespace-nowrap absolute top-1/2 -right-8 -translate-y-1/2">
                Unified Flow
              </div>
              <div className="w-3 h-3 bg-mint mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
