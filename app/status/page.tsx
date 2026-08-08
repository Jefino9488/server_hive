import { CheckCircle2, Activity } from "lucide-react";

export default function Status() {
  const systems = [
    { name: "Build Infrastructure", status: "Operational" },
    { name: "Server Provisioning", status: "Operational" },
    { name: "ServerHive Drive", status: "Operational" },
    { name: "Monitoring", status: "Operational" },
    { name: "Payment Verification", status: "Operational" },
    { name: "Automated Deployment", status: "Operational" },
    { name: "API", status: "Operational" }
  ];

  return (
    <div className="pt-24 pb-32 bg-bg-base min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-border-strong pb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-text-primary">System Status</h1>
            <p className="text-text-secondary">Current status of ServerHive infrastructure and services.</p>
          </div>
          <div className="text-sm text-text-muted flex items-center gap-2 uppercase tracking-widest">
            <Activity className="w-4 h-4" />
            Last updated: Just now
          </div>
        </div>

        <div className="bg-bg-surface border border-border-strong p-6 flex items-center gap-4 mb-12">
          <CheckCircle2 className="w-6 h-6 text-text-primary" />
          <span className="text-lg font-bold text-text-primary uppercase tracking-wide">All Systems Operational</span>
        </div>

        <div className="bg-bg-surface border border-border-strong mb-12">
          <div className="px-6 py-4 border-b border-border-strong bg-bg-elevated">
            <h2 className="font-bold text-text-primary uppercase tracking-wider text-sm">Core Services</h2>
          </div>
          <div className="divide-y divide-border-strong">
            {systems.map((sys, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-bg-elevated transition-colors">
                <span className="text-text-primary font-medium">{sys.name}</span>
                <span className="text-text-primary text-sm font-bold uppercase flex items-center gap-2">
                  <span className="w-2 h-2 bg-text-primary border border-border-strong" />
                  {sys.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-sm font-mono text-text-muted p-8 border border-border-strong bg-bg-surface">
          {'//'} Frontend placeholder until status backend is connected
        </div>
      </div>
    </div>
  );
}
