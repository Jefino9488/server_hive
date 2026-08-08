import {
  Terminal,
  Code,
  Cpu,
  TestTube2,
  CloudUpload,
  Archive,
} from "lucide-react";

export function Workflow() {
  const steps = [
    {
      num: "01",
      title: "Provision",
      desc: "Instantly deploy isolated, high-core Linux environments with full root access.",
      icon: <Terminal className="w-5 h-5" />,
    },
    {
      num: "02",
      title: "Develop",
      desc: "Access a full browser-based IDE, clone massive source trees, and write code.",
      icon: <Code className="w-5 h-5" />,
    },
    {
      num: "03",
      title: "Build",
      desc: "Run your most demanding compilations—AOSP, kernel, or heavy C++ binaries.",
      icon: <Cpu className="w-5 h-5" />,
    },
    {
      num: "04",
      title: "Test",
      desc: "Validate outputs instantly over the network or via integrated tools.",
      icon: <TestTube2 className="w-5 h-5" />,
    },
    {
      num: "05",
      title: "Deploy",
      desc: "Push artifacts securely to external servers, webhooks, or cloud storage.",
      icon: <CloudUpload className="w-5 h-5" />,
    },
    {
      num: "06",
      title: "Release",
      desc: "Store final releases and logs in your persistent ServerHive Drive.",
      icon: <Archive className="w-5 h-5" />,
    },
  ];

  return (
    <section className="py-24 bg-bg-base border-b border-border-strong relative overflow-hidden flex flex-col">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-border-strong pb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-surface text-text-secondary font-medium text-[10px] font-mono mb-6 border border-border-strong tracking-widest uppercase">
              {"// Operation Sequence"}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text-primary font-heading leading-tight uppercase">
              From source tree <br className="hidden md:block" /> to release.
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-sm uppercase mt-6 md:mt-0 leading-relaxed text-left md:text-right">
            A CONTINUOUS, FRICTIONLESS WORKFLOW. EVERYTHING YOU NEED, EXECUTED
            DIRECTLY FROM YOUR BROWSER.
          </p>
        </div>

        <div className="flex flex-col border-t border-border-strong">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex flex-col md:flex-row border-b border-border-strong group hover:bg-bg-surface transition-colors"
            >
              <div className="md:w-32 lg:w-48 p-6 md:p-8 flex items-center justify-start border-b md:border-b-0 md:border-r border-border-strong bg-[#030303] group-hover:bg-primary transition-colors">
                <span className="text-5xl lg:text-7xl font-black font-mono text-text-muted opacity-30 group-hover:text-bg-base group-hover:opacity-100 transition-all tracking-tighter">
                  {step.num}
                </span>
              </div>

              <div className="md:w-64 p-6 md:p-8 flex items-center gap-6 border-b md:border-b-0 md:border-r border-border-strong">
                <div className="w-10 h-10 border border-border-strong bg-bg-base flex items-center justify-center text-text-muted group-hover:text-primary group-hover:border-primary transition-colors shrink-0">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary font-heading uppercase tracking-wide group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
              </div>

              <div className="flex-1 p-6 md:p-8 flex items-center">
                <p className="text-xs lg:text-sm font-mono text-text-secondary uppercase leading-relaxed group-hover:text-text-primary transition-colors">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
