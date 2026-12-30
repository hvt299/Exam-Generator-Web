'use client';

import { Brand } from './Brand';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FileStack, BookOpen, Layers, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Trang chủ', icon: Layers },
    { href: '/generator', label: 'Trộn đề thi', icon: FileStack },
    { href: '/docs', label: 'Quy chuẩn & Hướng dẫn', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/85 dark:bg-ink-900/85 border-b border-ink-200/80 dark:border-ink-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4">
          <Brand />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-accent-50 text-accent-700 dark:bg-accent-950/60 dark:text-accent-300'
                    : 'text-ink-600 hover:text-ink-900 hover:bg-ink-100 dark:text-ink-300 dark:hover:text-white dark:hover:bg-ink-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-accent-600 dark:text-accent-400' : 'text-ink-400 dark:text-ink-500'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions & Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />

        </div>

        {/* Mobile Hamburger & Theme Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Đóng danh mục điều hướng' : 'Mở danh mục điều hướng'}
            className="p-2.5 rounded-xl border border-ink-200 dark:border-ink-800 text-ink-700 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-ink-200 dark:border-ink-800 bg-white/95 dark:bg-ink-900/95 backdrop-blur-md px-4 py-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-accent-50 text-accent-700 dark:bg-accent-950/60 dark:text-accent-300'
                    : 'text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-accent-600 dark:text-accent-400' : 'text-ink-400 dark:text-ink-500'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}

        </div>
      )}
    </header>
  );
}
