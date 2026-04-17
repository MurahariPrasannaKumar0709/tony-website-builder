import React from 'react';

export interface HeroMinimalProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  className?: string;
}

export default function HeroMinimal({
  title,
  subtitle,
  ctaText = 'Start Building',
  className = ''
}: HeroMinimalProps) {
  return (
    <section className={`py-24 sm:py-32 bg-background ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl tracking-[-0.02em]">
            {title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {subtitle}
          </p>
          <div className="mt-10 flex items-center justify-center">
            <a href="#" className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-sm hover:bg-foreground/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
              {ctaText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
