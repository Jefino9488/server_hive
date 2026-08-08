export function PlatformEcosystem() {
  return (
    <section id="platform" className="py-24 md:py-32 relative bg-bg-base/80 backdrop-blur-sm border-t border-border-strong/50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-surface text-text-secondary font-medium text-xs mb-6 border border-border-strong tracking-widest uppercase">
            End-to-End
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-text-primary font-heading leading-tight">
            Everything between code and release.
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed">
            ServerHive brings infrastructure, development environments, monitoring, storage, testing, and deployment into one cohesive ecosystem.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-bg-surface/40 backdrop-blur-md border border-border-strong/50 rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 group hover:border-primary/50 transition-colors shadow-2xl">
            
            <div className="flex-1 w-full relative z-10">
              <div className="px-6 py-2 border border-border-strong/50 bg-bg-base/50 backdrop-blur-sm rounded-xl text-text-primary font-bold tracking-widest uppercase text-sm mb-12 inline-block">
                ServerHive Core
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                <div className="flex flex-col bg-bg-base/50 backdrop-blur-md border border-border-strong/50 rounded-2xl p-6 relative">
                  <div className="text-text-primary font-bold mb-4 tracking-widest text-xs uppercase font-heading">Develop</div>
                  <div className="text-text-primary font-bold text-lg mb-1">CodeServer</div>
                  <div className="text-sm text-text-secondary font-medium">Browser IDE</div>
                  <div className="absolute top-1/2 -right-3 w-6 h-px bg-border-strong hidden sm:block"></div>
                </div>

                <div className="flex flex-col bg-bg-base/50 backdrop-blur-md border border-border-strong/50 rounded-2xl p-6 relative">
                  <div className="text-text-primary font-bold mb-4 tracking-widest text-xs uppercase font-heading">Build</div>
                  <div className="text-text-primary font-bold text-lg mb-1">AOSP / CI</div>
                  <div className="text-sm text-text-secondary font-medium">Dedicated Compilation</div>
                  <div className="absolute top-1/2 -left-3 w-6 h-px bg-border-strong hidden sm:block"></div>
                </div>

                <div className="flex flex-col bg-bg-base/50 backdrop-blur-md border border-border-strong/50 rounded-2xl p-6 relative">
                  <div className="text-text-primary font-bold mb-4 tracking-widest text-xs uppercase font-heading">Test</div>
                  <div className="text-text-primary font-bold text-lg mb-1">Remote ADB</div>
                  <div className="text-sm text-text-secondary font-medium">Device Validation</div>
                  <div className="absolute top-1/2 -right-3 w-6 h-px bg-border-strong hidden sm:block"></div>
                </div>

                <div className="flex flex-col bg-bg-base/50 backdrop-blur-md border border-border-strong/50 rounded-2xl p-6 relative">
                  <div className="text-text-primary font-bold mb-4 tracking-widest text-xs uppercase font-heading">Deploy</div>
                  <div className="text-text-primary font-bold text-lg mb-1">Drive & GoFile</div>
                  <div className="text-sm text-text-secondary font-medium">Artifact Storage</div>
                  <div className="absolute top-1/2 -left-3 w-6 h-px bg-border-strong hidden sm:block"></div>
                </div>
              </div>
            </div>
            
            <div className="hidden md:block w-px h-64 bg-border-strong relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-primary"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
