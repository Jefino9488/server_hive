import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border-strong bg-bg-surface mt-24">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="text-xl font-bold tracking-tight text-text-primary flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-text-primary flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-bg-base"></div>
              </div>
              ServerHive
            </Link>
            <p className="text-text-secondary max-w-sm">
              Developer infrastructure built for faster builds and faster releases.
            </p>
          </div>
          
          <div>
            <h3 className="text-text-primary font-bold mb-4">Product</h3>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li><Link href="#platform" className="hover:text-text-primary transition-colors">Platform</Link></li>
              <li><Link href="#infrastructure" className="hover:text-text-primary transition-colors">Infrastructure</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-text-primary font-bold mb-4">Resources</h3>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li><Link href="/blog" className="hover:text-text-primary transition-colors">Blog</Link></li>
              <li><Link href="/status" className="hover:text-text-primary transition-colors">Status</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">Documentation</Link></li>
              <li><Link href="#" className="hover:text-text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border-subtle mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
          <p>&copy; {new Date().getFullYear()} ServerHive. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
