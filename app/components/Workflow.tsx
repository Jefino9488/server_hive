export function Workflow() {
  const steps = [
    { num: "01", title: "Provision", desc: "Get a ready-to-use Linux environment." },
    { num: "02", title: "Develop", desc: "Use the integrated browser IDE." },
    { num: "03", title: "Build", desc: "Compile demanding projects on powerful infrastructure." },
    { num: "04", title: "Test", desc: "Quickly validate Android builds through ADB." },
    { num: "05", title: "Deploy", desc: "Automatically upload completed artifacts." },
    { num: "06", title: "Release", desc: "Keep builds and release assets organized through ServerHive Drive." }
  ];

  return (
    <section className="py-24 bg-bg-surface border-y border-border-strong">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-text-primary">
            From source tree to release.
          </h2>
          <p className="text-text-secondary">
            A continuous, frictionless workflow designed for modern developers.
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-border-strong -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-6 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-bg-base border border-border-strong flex items-center justify-center text-text-primary font-mono text-sm mb-4 font-bold">
                  {step.num}
                </div>
                <h3 className="text-text-primary font-bold mb-2">{step.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed max-w-[150px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
