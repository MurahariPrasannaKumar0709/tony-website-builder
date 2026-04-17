import React, { useState } from 'react';

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarSimpleProps {
  logoText?: string;
  links?: NavLink[];
  ctaText?: string;
  className?: string;
}

export default function NavbarSimple({
  logoText = 'ACME Corp',
  links = [
    { label: 'Product', href: '#' },
    { label: 'Features', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: 'About', href: '#' }
  ],
  ctaText = 'Log in',
  className = ''
}: NavbarSimpleProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={`absolute inset-x-0 top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40 ${className}`}>
      <nav className="flex items-center justify-between p-6 lg:px-8 max-w-7xl mx-auto" aria-label="Global">
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2">
            <span className="sr-only">{logoText}</span>
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">A</span>
            </div>
            <span className="font-semibold text-xl tracking-tight text-foreground">{logoText}</span>
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors">
              {link.label}
            </a>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a href="#" className="text-sm font-semibold leading-6 text-foreground hover:opacity-80 transition-opacity">
            {ctaText} <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </nav>
      {/* Mobile Menu logic would go here */}
    </header>
  );
}
