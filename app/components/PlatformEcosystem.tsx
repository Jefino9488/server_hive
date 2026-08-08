export function PlatformEcosystem() {
  return (
    <section id="platform" className="py-24 md:py-32 relative bg-bg-base border-t border-border-strong">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-text-primary">
            Everything between code and release.
          </h2>
          <p className="text-lg text-text-secondary">
            ServerHive brings infrastructure, development environments, monitoring, storage, testing, and deployment into one ecosystem.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-bg-surface border border-border-strong p-8 md:p-12 relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center">
              <div className="px-6 py-2 border border-border-strong bg-bg-base text-text-primary font-bold tracking-widest uppercase text-sm mb-12">
                ServerHive
              </div>

              {/* Connecting line */}
              <div className="w-px h-12 bg-border-strong -mt-12 mb-8" />
              <div className="w-full max-w-2xl h-px bg-border-strong mb-8 relative">
                <div className="absolute top-1/2 left-0 w-2 h-2 bg-text-primary -translate-y-1/2 -translate-x-1/2" />
                <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-text-primary -translate-y-1/2 -translate-x-1/2" />
                <div className="absolute top-1/2 right-0 w-2 h-2 bg-text-primary -translate-y-1/2 translate-x-1/2" />
              </div>

              <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative mb-8">
                {/* Connecting lines down */}
                <div className="hidden md:block absolute top-0 left-0 w-px h-8 bg-border-strong -mt-8" />
                <div className="hidden md:block absolute top-0 left-1/2 w-px h-8 bg-border-strong -mt-8 -translate-x-1/2" />
                <div className="hidden md:block absolute top-0 right-0 w-px h-8 bg-border-strong -mt-8" />

                <div className="flex flex-col items-center">
                  <div className="text-text-primary font-bold mb-4 tracking-widest text-sm uppercase">BUILD</div>
                  <div className="w-full bg-bg-base border border-border-strong p-4">
                    <div className="text-text-primary font-bold mb-1">AOSP / CI</div>
                    <div className="text-sm text-text-secondary font-medium">Compilation</div>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="text-text-primary font-bold mb-4 tracking-widest text-sm uppercase">DEVELOP</div>
                  <div className="w-full bg-bg-base border border-border-strong p-4">
                    <div className="text-text-primary font-bold mb-1">CodeServer</div>
                    <div className="text-sm text-text-secondary font-medium">Browser IDE</div>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="text-text-primary font-bold mb-4 tracking-widest text-sm uppercase">DEPLOY</div>
                  <div className="w-full bg-bg-base border border-border-strong p-4">
                    <div className="text-text-primary font-bold mb-1">Drive</div>
                    <div className="text-sm text-text-secondary font-medium">GoFile</div>
                  </div>
                </div>
              </div>

              {/* Connecting line */}
              <div className="w-px h-12 bg-border-strong" />

              <div className="w-full max-w-2xl h-px bg-border-strong mt-8 mb-8 relative hidden md:block">
                 <div className="absolute top-1/2 left-0 w-2 h-2 bg-text-primary -translate-y-1/2 -translate-x-1/2" />
                 <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-text-primary -translate-y-1/2 -translate-x-1/2" />
                 <div className="absolute top-1/2 right-0 w-2 h-2 bg-text-primary -translate-y-1/2 translate-x-1/2" />
              </div>

              <div className="flex flex-col items-center mt-8">
                <div className="text-text-primary font-bold mb-4 tracking-widest text-sm uppercase">TEST</div>
                <div className="bg-bg-base border border-border-strong px-8 py-4 text-center min-w-[200px]">
                  <div className="text-text-primary font-bold mb-1">ADB</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
