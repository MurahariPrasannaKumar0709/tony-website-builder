import React from 'react';

export interface HeroCenteredProps {
  title: string;
  subtitle: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  badgeText?: string;
  className?: string;
}

export default function HeroCentered({
  title,
  subtitle,
  primaryButtonText = 'Get Started',
  secondaryButtonText = 'Learn More',
  badgeText,
  className = ''
}: HeroCenteredProps) {
  return (
    <section className={`relative isolate px-6 pt-14 lg:px-8 bg-background overflow-hidden ${className}`}>
      {/* Background gradient blob for dynamic feel */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
      </div>
      
      <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
        <div className="hidden sm:mb-8 sm:flex sm:justify-center">
          {badgeText && (
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-foreground ring-1 ring-border hover:ring-foreground/20 transition-all duration-300">
              {badgeText} <a href="#" className="font-semibold text-primary"><span className="absolute inset-0" aria-hidden="true" />Read more <span aria-hidden="true">&rarr;</span></a>
            </div>
          )}
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl tracking-[-0.02em]">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {subtitle}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a href="#" className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              {primaryButtonText}
            </a>
            <a href="#" className="text-sm font-semibold leading-6 text-foreground group">
              {secondaryButtonText} <span aria-hidden="true" className="group-hover:translate-x-1 inline-block transition-transform duration-300">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
