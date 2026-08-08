import { X, Check } from 'lucide-react';

export function WhyServerHive() {
  const problems = [
    "Expensive local hardware",
    "Long compilation times",
    "Complex environment configuration",
    "Manual artifact storage management",
    "Tedious server maintenance",
    "Monitoring multiple separate systems"
  ];

  const solutions = [
    "Ready-to-use scalable infrastructure",
    "Near-dedicated performance",
    "Integrated browser development environment",
    "Persistent ServerHive Drive storage",
    "Automated deployment & testing",
    "Unified ecosystem and monitoring"
  ];

  return (
    <section className="py-24 bg-bg-surface/80 backdrop-blur-sm border-t border-border-strong/50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-text-primary">
            Stop maintaining the machine. Start building.
          </h2>
          <p className="text-text-secondary text-lg">
            Move away from disjointed tools and local hardware bottlenecks.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 border border-border-strong/50 rounded-3xl overflow-hidden shadow-2xl">
          <div className="bg-bg-base/40 backdrop-blur-md p-8 md:p-12 border-b md:border-b-0 md:border-r border-border-strong/50">
            <h3 className="text-xl font-bold text-text-primary mb-8 tracking-widest uppercase text-sm">The Old Way</h3>
            <ul className="space-y-6">
              {problems.map((prob, i) => (
                <li key={i} className="flex items-start gap-4 text-text-secondary font-medium">
                  <div className="mt-1 text-text-muted">
                    <X className="w-4 h-4" />
                  </div>
                  {prob}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-bg-elevated/40 backdrop-blur-md p-8 md:p-12 relative">
            <h3 className="text-xl font-bold text-text-primary mb-8 flex items-center gap-2 tracking-widest uppercase text-sm">
              <div className="w-5 h-5 bg-text-primary flex items-center justify-center">
                <div className="w-2 h-2 border-2 border-bg-base"></div>
              </div>
              ServerHive
            </h3>
            
            <ul className="space-y-6">
              {solutions.map((sol, i) => (
                <li key={i} className="flex items-start gap-4 text-text-primary font-bold">
                  <div className="mt-1 text-text-primary">
                    <Check className="w-4 h-4" />
                  </div>
                  {sol}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
