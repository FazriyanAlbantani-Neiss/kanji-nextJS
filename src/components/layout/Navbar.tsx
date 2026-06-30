'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brain, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Dashboard' },
  { href: '/session', label: 'Session' },
  { href: '/stats', label: 'Stats' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-canvas border-b border-hairline">
      <nav className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <Brain className="w-5 h-5 text-on-primary" />
          </div>
          <span className="text-body-md-medium text-ink">Kanji N3</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-md text-body-sm-medium transition-colors ${
                  isActive
                    ? 'text-ink bg-surface'
                    : 'text-steel hover:text-ink hover:bg-surface-soft'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <Link
            href="/session"
            className="inline-flex items-center justify-center bg-primary text-on-primary hover:bg-primary-pressed rounded-md text-button-md px-4 py-2 h-9 transition-colors"
          >
            Start Session
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-steel hover:text-ink"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-canvas px-4 py-3 space-y-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-md text-body-sm-medium ${
                  isActive
                    ? 'text-ink bg-surface'
                    : 'text-steel hover:text-ink hover:bg-surface-soft'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/session"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center bg-primary text-on-primary hover:bg-primary-pressed rounded-md text-button-md px-4 py-2 transition-colors"
            >
              Start Session
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
