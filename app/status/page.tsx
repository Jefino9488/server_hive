"use client";

import {
  CheckCircle2,
  Activity,
  Server,
  Database,
  Cloud,
  Shield,
  GitBranch,
  Key,
} from "lucide-react";
import { motion } from "framer-motion";

const generateUptime = (seed: number) => {
  return Array.from({ length: 60 }).map((_, i) => {
    let status = "operational";
    if (seed > 0) {
      if (i === seed % 60 || i === (seed * 7) % 60) {
        status = seed % 2 === 0 ? "degraded" : "down";
      }
    }
    return status;
  });
};

export default function Status() {
  const systems = [
    {
      name: "Build Infrastructure",
      status: "Operational",
      uptime: "99.99%",
      icon: Server,
      history: generateUptime(1),
    },
    {
      name: "Server Provisioning",
      status: "Operational",
      uptime: "100.00%",
      icon: Cloud,
      history: generateUptime(0),
    },
    {
      name: "ServerHive Drive",
      status: "Operational",
      uptime: "99.95%",
      icon: Database,
      history: generateUptime(3),
    },
    {
      name: "Monitoring",
      status: "Operational",
      uptime: "100.00%",
      icon: Activity,
      history: generateUptime(0),
    },
    {
      name: "Payment Verification",
      status: "Operational",
      uptime: "99.99%",
      icon: Shield,
      history: generateUptime(5),
    },
    {
      name: "Automated Deployment",
      status: "Operational",
      uptime: "99.89%",
      icon: GitBranch,
      history: generateUptime(4),
    },
    {
      name: "API Gateway",
      status: "Operational",
      uptime: "100.00%",
      icon: Key,
      history: generateUptime(0),
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" as const },
    },
  };

  return (
    <div className="pt-24 pb-32 bg-bg-base min-h-screen relative">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="mb-10 text-center sm:text-left">
          <motion.h1
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-text-primary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            System Status
          </motion.h1>
          <motion.p
            className="text-text-secondary text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Current status of ServerHive infrastructure and services.
          </motion.p>
        </div>

        <motion.div
          className="bg-mint/10 border border-mint/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 rounded-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-mint" />
            <span className="text-xl font-bold text-mint">
              All Systems Operational
            </span>
          </div>
          <div className="text-sm text-mint/80 flex items-center gap-2 font-mono uppercase tracking-widest">
            <Activity className="w-4 h-4" />
            Refreshed just now
          </div>
        </motion.div>

        <motion.div
          className="bg-bg-surface border border-border-strong rounded-xl overflow-hidden shadow-sm"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {systems.map((sys, i) => {
            const Icon = sys.icon;
            const isLast = i === systems.length - 1;

            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className={`p-6 ${!isLast ? "border-b border-border-strong" : ""} hover:bg-bg-elevated/50 transition-colors`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-bg-elevated border border-border-strong flex items-center justify-center text-text-secondary">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-bold text-text-primary">
                      {sys.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-mint" />
                    <span className="text-mint text-sm font-medium">
                      {sys.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-end h-10 gap-[2px] w-full">
                    {sys.history.map((status, idx) => {
                      let bgColor = "bg-mint";
                      if (status === "degraded") bgColor = "bg-amber-400";
                      if (status === "down") bgColor = "bg-red-500";

                      return (
                        <div
                          key={idx}
                          className={`flex-1 rounded-sm min-w-[2px] h-full ${bgColor} opacity-60 hover:opacity-100 transition-opacity cursor-crosshair`}
                          title={`${status.charAt(0).toUpperCase() + status.slice(1)}`}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between text-xs text-text-muted font-medium mt-1">
                    <span>60 days ago</span>
                    <span className="text-text-secondary border-b border-border-strong border-dashed pb-[1px]">
                      {sys.uptime} uptime
                    </span>
                    <span>Today</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-12 text-center text-[10px] font-mono text-text-muted p-6 border border-border-strong rounded-xl bg-bg-surface border-dashed uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {"//"} Frontend placeholder until status backend is connected
        </motion.div>
      </div>
    </div>
  );
}
