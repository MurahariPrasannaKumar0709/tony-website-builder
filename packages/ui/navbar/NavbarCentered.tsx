import React from 'react';
import { NavLink } from './NavbarSimple';

export interface NavbarCenteredProps {
  logoText?: string;
  loginHref?: string;
  links?: NavLink[];
  className?: string;
}

export default function NavbarCentered({
  logoText = 'ACME Corp',
  loginHref = '#',
  links = [
    { label: 'Product', href: '#' },
    { label: 'Features', href: '#' },
    { label: 'Company', href: '#' }
  ],
  className = ''
}: NavbarCenteredProps) {
  return (
    <header className={`bg-background border-b border-border/40 ${className}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
        <div className="flex flex-1">
          <div className="hidden lg:flex lg:gap-x-12">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="text-sm font-semibold leading-6 text-muted-foreground hover:text-foreground transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <a href="#" className="-m-1.5 p-1.5 flex lg:flex-1 lg:justify-center items-center gap-2">
          <span className="sr-only">{logoText}</span>
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-sm"></div>
          <span className="font-bold text-xl tracking-tighter text-foreground">{logoText}</span>
        </a>
        <div className="flex flex-1 justify-end">
          <a href={loginHref} className="text-sm font-semibold leading-6 text-foreground">
            Log in <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
