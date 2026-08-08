import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-bg-base border-b border-border-subtle">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold tracking-tight text-text-primary flex items-center gap-2">
            <div className="w-6 h-6 bg-text-primary flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-bg-base"></div>
            </div>
            ServerHive
          </Link>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-text-secondary">
            <Link href="#platform" className="hover:text-text-primary transition-colors">Features</Link>
            <Link href="#infrastructure" className="hover:text-text-primary transition-colors">Docs</Link>
            <Link href="/blog" className="hover:text-text-primary transition-colors">Blog</Link>
            <Link href="/status" className="hover:text-text-primary transition-colors">Status</Link>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm font-medium">
          <ThemeToggle />
          <Link href="#" className="text-text-secondary hover:text-text-primary transition-colors hidden md:block">
            Log in
          </Link>
          <Link href="#" className="bg-text-primary text-bg-base border border-text-primary px-4 py-2 hover:opacity-90 transition-opacity font-medium">
            Sign up
          </Link>
        </div>
      </div>
    </nav>
  );
}
