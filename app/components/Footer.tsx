import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative bg-bg-base border-t border-border-strong overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          <div className="md:col-span-6 lg:col-span-6">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-text-primary flex items-center gap-3 mb-6 hover:text-primary transition-colors font-heading"
            >
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                <div className="w-3 h-3 border-[2.5px] border-bg-base"></div>
              </div>
              ServerHive
            </Link>
            <p className="text-text-secondary max-w-sm mb-8 leading-relaxed">
              Powerful, ready-to-use infrastructure for developers building
              demanding software. No hardware headaches. No maintenance.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <h3 className="text-text-primary font-bold mb-6 tracking-widest uppercase text-xs">
              Resources
            </h3>
            <ul className="space-y-4 text-sm font-medium text-text-secondary">
              <li>
                <Link
                  href="/blog"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="text-border-strong font-mono">/</span> Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/status"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="text-border-strong font-mono">/</span> Status
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="text-border-strong font-mono">/</span>{" "}
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="text-border-strong font-mono">/</span>{" "}
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <h3 className="text-text-primary font-bold mb-6 tracking-widest uppercase text-xs">
              Legal
            </h3>
            <ul className="space-y-4 text-sm font-medium text-text-secondary">
              <li>
                <Link
                  href="#"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="text-border-strong font-mono">/</span>{" "}
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="text-border-strong font-mono">/</span> Terms
                  of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-strong mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-text-muted">
          <p>
            &copy; {new Date().getFullYear()} ServerHive Inc. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="hover:text-text-primary transition-colors"
            >
              GitHub
            </Link>
            <Link
              href="#"
              className="hover:text-text-primary transition-colors"
            >
              Twitter
            </Link>
            <Link
              href="#"
              className="hover:text-text-primary transition-colors"
            >
              Discord
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
