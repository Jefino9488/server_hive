import { Server, Activity, Database, Cloud } from "lucide-react";

export function DashboardPreview() {
  return (
    <section className="py-24 overflow-hidden bg-bg-base">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-text-primary">
            Scale your build environment with your workload.
          </h2>
          <p className="text-lg text-text-secondary">
            ServerHive provides scalable Linux infrastructure ranging from
            lightweight development environments to high-core machines designed
            for demanding builds.
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative group">
          <div className="relative bg-bg-base border border-border-strong overflow-hidden transform transition duration-500 hover:scale-[1.01]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-strong bg-bg-surface">
              <div className="flex items-center gap-3 text-text-primary font-bold">
                <div className="w-5 h-5 bg-primary flex items-center justify-center">
                  <div className="w-2.5 h-2.5 border-2 border-bg-base"></div>
                </div>
                SERVERHIVE
              </div>
              <div className="flex items-center gap-4 text-xs font-bold text-text-muted">
                <div className="flex items-center gap-1.5 bg-bg-base px-3 py-1.5 border border-border-strong uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-mint"></span>
                  Build Node Connected
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-strong">
              <div className="md:col-span-2 p-8 bg-bg-base">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="text-text-muted text-sm font-bold uppercase tracking-wider mb-1">
                      Active Build #4821
                    </div>
                    <div className="text-xl font-bold text-text-primary">
                      AOSP / xaga
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-text-primary text-2xl font-mono font-bold">
                      82%
                    </div>
                    <div className="text-text-secondary text-xs uppercase tracking-wider font-bold">
                      Compiling framework
                    </div>
                  </div>
                </div>

                <div className="w-full h-1 bg-border-strong overflow-hidden mb-8">
                  <div className="h-full bg-primary w-[82%] relative"></div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-text-muted text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" /> CPU
                    </div>
                    <div className="text-text-primary font-mono font-bold text-lg mb-1">
                      78%
                    </div>
                    <div className="w-full h-1 bg-border-strong overflow-hidden">
                      <div className="h-full bg-primary w-[78%]" />
                    </div>
                  </div>
                  <div>
                    <div className="text-text-muted text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Server className="w-3.5 h-3.5" /> Memory
                    </div>
                    <div className="text-text-primary font-mono font-bold text-lg mb-1">
                      11.4 / 16 GB
                    </div>
                    <div className="w-full h-1 bg-border-strong overflow-hidden">
                      <div className="h-full bg-primary w-[71%]" />
                    </div>
                  </div>
                  <div>
                    <div className="text-text-muted text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5" /> Storage
                    </div>
                    <div className="text-text-primary font-mono font-bold text-lg mb-1">
                      214 / 400 GB
                    </div>
                    <div className="w-full h-1 bg-border-strong overflow-hidden">
                      <div className="h-full bg-primary w-[53%]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-bg-surface">
                <div className="mb-8">
                  <h4 className="text-text-primary text-sm font-bold tracking-widest uppercase mb-4">
                    SYSTEM
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-text-secondary font-bold">
                        <span className="w-1.5 h-1.5 bg-mint" /> Build Node
                      </div>
                      <span className="text-mint font-bold uppercase text-xs tracking-wider">
                        Healthy
                      </span>
                    </li>
                    <li className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-text-secondary font-bold">
                        <span className="w-1.5 h-1.5 bg-mint" /> Storage
                      </div>
                      <span className="text-mint font-bold uppercase text-xs tracking-wider">
                        Healthy
                      </span>
                    </li>
                    <li className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-text-secondary font-bold">
                        <span className="w-1.5 h-1.5 bg-mint" /> Network
                      </div>
                      <span className="text-mint font-bold uppercase text-xs tracking-wider">
                        Healthy
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-text-primary text-sm font-bold tracking-widest uppercase mb-4">
                    DEPLOYMENT
                  </h4>
                  <ul className="space-y-4">
                    <li className="flex gap-3 text-sm">
                      <div className="mt-0.5">
                        <Cloud className="w-4 h-4 text-text-muted" />
                      </div>
                      <div>
                        <div className="text-text-secondary font-bold">
                          Build artifact generated
                        </div>
                        <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-bold">
                          2 mins ago
                        </div>
                      </div>
                    </li>
                    <li className="flex gap-3 text-sm">
                      <div className="mt-0.5">
                        <Activity className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-primary font-bold">
                          Uploading to Drive...
                        </div>
                        <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-bold">
                          In progress
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
