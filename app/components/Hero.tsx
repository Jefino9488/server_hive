'use client';
import { Play, ArrowRight, ShieldCheck, Zap, Headphones, Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Hero() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return p + Math.floor(Math.random() * 5) + 1;
      });
    }, 200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-24 pb-32 bg-bg-base border-b border-border-subtle overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Ambient Blurs */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-64 w-[500px] h-[500px] bg-primary/10 rounded-full mix-blend-screen filter blur-[128px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Text Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-surface text-text-secondary font-medium text-xs mb-8 border border-border-strong tracking-widest uppercase">
              Developer Infrastructure
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-text-primary mb-6 leading-[1.1] font-heading">
              Build faster.<br />
              Ship sooner.
            </h1>
            
            <p className="text-lg text-text-secondary mb-10 leading-relaxed max-w-xl">
              Powerful, ready-to-use infrastructure for developers building demanding software. No hardware headaches. No maintenance. Just build.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
              <button className="w-full sm:w-auto px-8 py-3.5 bg-text-primary text-bg-base font-medium rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                Get Started <ArrowRight className="w-4 h-4" />
              </button>
              <button className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-border-strong text-text-primary font-medium rounded-xl hover:bg-bg-surface transition-colors flex items-center justify-center gap-2">
                <Terminal className="w-4 h-4 text-text-secondary" /> View Documentation
              </button>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-text-secondary">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-text-primary" /> Isolated & Secure
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-text-primary" /> High Performance
              </div>
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-text-primary" /> 24/7 Support
              </div>
            </div>
          </div>

          {/* Right Column - Visuals */}
          <div className="relative h-[350px] sm:h-[450px] lg:h-[500px] mt-12 lg:mt-0">
            {/* A single, sleek, perfectly aligned IDE / Terminal window */}
            <div className="w-full h-full bg-[#0D0D12] border border-border-strong rounded-2xl flex flex-col shadow-2xl overflow-hidden">
              {/* Window Header */}
              <div className="h-10 border-b border-[#2D2B42] flex items-center px-4 bg-[#14141B] shrink-0">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                </div>
                <div className="mx-auto text-xs font-mono text-[#8F8CA8] truncate px-2">build-node-01 — serverhive</div>
              </div>
              
              {/* Window Body: Terminal Output */}
              <div className="p-4 sm:p-8 font-mono text-xs sm:text-sm leading-relaxed text-[#8F8CA8] flex-1 flex flex-col overflow-hidden">
                <div className="text-white mb-4 sm:mb-6 whitespace-nowrap overflow-hidden text-ellipsis"><span className="text-primary font-bold">~</span> $ serverhive build android --target xaga</div>
                <div className="mb-1 sm:mb-2 truncate">Initializing remote build environment... <span className="text-mint">✓</span></div>
                <div className="mb-1 sm:mb-2 truncate">Allocating 64-core dedicated node... <span className="text-mint">✓</span></div>
                <div className="mb-1 sm:mb-2 truncate hidden sm:block">Syncing source tree... <span className="text-mint">✓</span></div>
                <div className="mb-4 sm:mb-8 text-white truncate hidden sm:block">Compiling AOSP (userdebug)...</div>
                
                {/* Progress bar styled minimally */}
                <div className="flex items-center gap-4 mb-4 mt-auto sm:mt-0">
                  <div className="flex-1 h-1 bg-[#2D2B42] overflow-hidden rounded-full">
                    <div className="h-full bg-primary transition-all duration-200" style={{ width: `${progress}%` }}></div>
                  </div>
                  <div className="w-10 sm:w-12 text-right text-white font-bold text-xs">{progress}%</div>
                </div>
                
                <div className="mt-auto">
                  {progress >= 100 ? (
                    <div className="text-white border-t border-[#2D2B42] pt-3 sm:pt-4 flex justify-between items-center animate-in fade-in duration-500">
                      <div className="truncate pr-2">
                        Build completed in <span className="text-mint">12m 45s</span>
                      </div>
                      <div className="px-2 py-1 sm:px-3 bg-mint/10 text-mint text-[10px] sm:text-xs uppercase tracking-wider font-bold rounded">
                        Deploying
                      </div>
                    </div>
                  ) : (
                    <div className="text-[#8F8CA8] border-t border-[#2D2B42] pt-3 sm:pt-4 truncate">
                      Building framework-res.apk...
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
