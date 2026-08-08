import {
  Wallet,
  HardDrive,
  LayoutTemplate,
  Activity,
  Smartphone,
  ShieldCheck,
  Rocket,
} from "lucide-react";

export function Features() {
  const features = [
    {
      title: "Flexible Billing",
      description:
        "Pause and resume plans when needed so you don't waste your balance while infrastructure is idle.",
      icon: <Wallet className="w-6 h-6 text-primary" />,
    },
    {
      title: "ServerHive Drive",
      description:
        "High-speed, persistent storage for build artifacts, ROMs, source archives, and development assets.",
      icon: <HardDrive className="w-6 h-6 text-cyan" />,
    },
    {
      title: "Integrated IDE",
      description:
        "Access a full browser-based CodeServer development environment directly from ServerHive.",
      icon: <LayoutTemplate className="w-6 h-6 text-yellow" />,
    },
    {
      title: "Real-Time Monitoring",
      description:
        "Monitor CPU, RAM, storage, system health, and build progress from a unified dashboard.",
      icon: <Activity className="w-6 h-6 text-sky" />,
    },
    {
      title: "Mobile Management",
      description:
        "Start machines, check build status, and manage deployments on the go from our mobile Mini-App.",
      icon: <Smartphone className="w-6 h-6 text-primary" />,
    },
    {
      title: "Unified Wallet",
      description:
        "Centralized balance and payment management across all ServerHive services and infrastructure.",
      icon: <Wallet className="w-6 h-6 text-primary" />,
    },
    {
      title: "Automated Verification",
      description:
        "AI-powered payment verification for quickly validating submissions and keeping you moving.",
      icon: <ShieldCheck className="w-6 h-6 text-mint" />,
    },
    {
      title: "Automated Deployment",
      description:
        "Automatically upload completed builds and artifacts directly to ServerHive Drive or GoFile.",
      icon: <Rocket className="w-6 h-6 text-pink" />,
    },
  ];

  return (
    <section className="py-24 bg-bg-base">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-text-primary">
            Infrastructure that gets out of your way.
          </h2>
          <p className="text-lg text-text-secondary">
            A complete ecosystem of tools designed to remove friction from your
            development pipeline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-bg-surface border border-border-strong p-6 hover:bg-bg-elevated transition-colors"
            >
              <div className="w-12 h-12 bg-bg-elevated flex items-center justify-center mb-6 border border-border-strong">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
