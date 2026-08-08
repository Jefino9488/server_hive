'use client';
import { Terminal, ArrowRight } from 'lucide-react';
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
    <section className="relative pt-24 pb-32 overflow-hidden bg-bg-base">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="text-sm font-semibold tracking-widest uppercase text-text-muted mb-8">
            ServerHive Ecosystem 2.0
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-text-primary mb-8 leading-tight">
            Build faster. <br className="hidden md:block" />
            Ship sooner.
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            Powerful, ready-to-use infrastructure for demanding builds, development environments, and deployment workflows.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-3 bg-text-primary text-bg-base font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 border border-text-primary">
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto px-8 py-3 bg-transparent border border-border-strong text-text-primary font-medium hover:bg-bg-surface transition-colors">
              Explore the Platform
            </button>
          </div>
        </div>

        {/* Terminal/Build Visualization */}
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-bg-base border border-border-strong">
            <div className="flex items-center px-4 py-3 border-b border-border-subtle bg-bg-surface">
              <div className="flex items-center text-xs text-text-muted font-mono gap-2">
                <Terminal className="w-3 h-3" /> serverhive build
              </div>
            </div>
            <div className="p-6 font-mono text-sm bg-bg-base">
              <div className="text-text-primary mb-2">$ serverhive build android</div>
              <div className="text-text-muted mb-1">Preparing environment...</div>
              <div className="text-text-muted mb-1">Allocating build resources...</div>
              <div className="text-text-muted mb-4">Compiling AOSP...</div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1 bg-bg-surface h-1 overflow-hidden">
                  <div 
                    className="h-full bg-text-primary transition-all duration-200 ease-out" 
                    style={{ width: `${progress}%` }} 
                  />
                </div>
                <div className="w-12 text-right text-text-primary">{progress}%</div>
              </div>

              {progress >= 100 && (
                <div className="mt-4 flex items-center gap-2 text-text-primary">
                  <span className="">✓</span> Build completed successfully.
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-4 text-sm font-medium text-text-muted">
            <span>Build</span>
            <ArrowRight className="w-4 h-4" />
            <span>Test</span>
            <ArrowRight className="w-4 h-4" />
            <span>Deploy</span>
          </div>
        </div>
      </div>
    </section>
  );
}
