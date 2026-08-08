import { Terminal, Code, Cpu, TestTube2, CloudUpload, Archive } from 'lucide-react';

export function Workflow() {
  const steps = [
    { num: "01", title: "Provision", desc: "Instantly deploy isolated, high-core Linux environments with full root access.", icon: <Terminal className="w-5 h-5" /> },
    { num: "02", title: "Develop", desc: "Access a full browser-based IDE, clone massive source trees, and write code.", icon: <Code className="w-5 h-5" /> },
    { num: "03", title: "Build", desc: "Run your most demanding compilations—AOSP, kernel, or heavy C++ binaries.", icon: <Cpu className="w-5 h-5" /> },
    { num: "04", title: "Test", desc: "Validate outputs instantly over the network or via integrated tools.", icon: <TestTube2 className="w-5 h-5" /> },
    { num: "05", title: "Deploy", desc: "Push artifacts securely to external servers, webhooks, or cloud storage.", icon: <CloudUpload className="w-5 h-5" /> },
    { num: "06", title: "Release", desc: "Store final releases and logs in your persistent ServerHive Drive.", icon: <Archive className="w-5 h-5" /> }
  ];

  return (
    <section className="py-24 bg-bg-surface/80 backdrop-blur-sm border-t border-border-strong/50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-base text-text-secondary font-medium text-xs mb-6 border border-border-strong tracking-widest uppercase">
                The Pipeline
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-text-primary font-heading leading-tight">
                From source tree to release.
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                A continuous, frictionless workflow designed for modern developers. Everything you need, directly accessible from your browser.
              </p>
            </div>
          </div>
          
          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
              {steps.map((step, i) => (
                <div key={i} className="bg-bg-base/50 backdrop-blur-md border border-border-strong/50 rounded-3xl p-8 group hover:border-primary/50 transition-colors">
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 bg-bg-surface/50 border border-border-strong/50 rounded-2xl flex items-center justify-center text-text-primary group-hover:text-primary transition-colors">
                      {step.icon}
                    </div>
                    <div className="text-5xl font-black text-bg-surface group-hover:text-border-subtle transition-colors font-heading tracking-tighter">
                      {step.num}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-text-primary font-heading mb-3">{step.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
