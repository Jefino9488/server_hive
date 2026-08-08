export function AospSection() {
  return (
    <section className="py-24 md:py-32 overflow-hidden border-t border-border-strong bg-bg-base">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-sm font-bold tracking-widest uppercase text-text-muted mb-6">
              AOSP & Custom ROMs
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight text-text-primary">
              Built for builds that push hardware to its limits.
            </h2>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              AOSP builds can turn a developer&apos;s machine into a bottleneck.
              ServerHive provides powerful Linux build environments designed for
              large Android source trees, long compilation workloads, and
              demanding development workflows.
            </p>

            <ul className="space-y-4">
              {[
                "Android framework development",
                "Kernel builds & CI/CD",
                "Large source trees",
                "Release builds",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-text-primary"
                >
                  <span className="w-1.5 h-1.5 bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative bg-bg-base border border-border-strong overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border-strong bg-bg-surface">
                <div className="text-xs text-text-muted font-mono">
                  serverhive@build-node:~/android
                </div>
              </div>

              <div className="p-6 font-mono text-sm leading-relaxed text-text-secondary bg-bg-base">
                <div className="mb-4">
                  <span className="text-cyan font-bold">$</span> lunch
                  lineage_xaga-userdebug
                </div>
                <div className="mb-4">
                  <span className="text-cyan font-bold">$</span> mka bacon
                </div>

                <div className="text-text-muted mb-1">
                  [ 42%] Building Android framework
                </div>
                <div className="text-text-muted mb-1">
                  [ 67%] Compiling vendor components
                </div>
                <div className="text-text-muted mb-1">
                  [ 84%] Packaging system image
                </div>
                <div className="text-text-muted mb-4">
                  [ 96%] Creating target files
                </div>
                <div className="text-mint mb-6 font-bold">
                  [100%] Build completed
                </div>

                <div className="text-text-primary font-bold flex items-center gap-2">
                  <span className="text-mint">✓</span> Build successful
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
