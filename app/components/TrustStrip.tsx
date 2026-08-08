export function TrustStrip() {
  const capabilities = [
    "High-core build machines",
    "Linux environments",
    "NVMe storage",
    "Real-time monitoring",
    "Browser-based development",
    "Automated deployment",
    "ADB testing",
    "Flexible infrastructure"
  ];

  return (
    <section className="border-y border-border-strong bg-bg-surface py-12">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-xl md:text-2xl font-medium text-text-primary mb-10">
          Infrastructure designed around the way developers actually work.
        </h2>
        
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 max-w-5xl mx-auto">
          {capabilities.map((cap, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-text-secondary">
              <span className="w-1.5 h-1.5 bg-text-primary" />
              {cap}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
