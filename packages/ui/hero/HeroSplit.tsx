import React from 'react';

export interface HeroSplitProps {
  title: string;
  subtitle: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  imageUrl?: string;
  imageAlt?: string;
  className?: string;
}

export default function HeroSplit({
  title,
  subtitle,
  primaryButtonText = 'Get Started',
  primaryButtonHref = '#',
  secondaryButtonText = 'Live demo',
  secondaryButtonHref = '#',
  imageUrl = 'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2102&q=80',
  imageAlt = 'App screenshot',
  className = ''
}: HeroSplitProps) {
  return (
    <div className={`relative bg-background overflow-hidden ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="relative z-10 pt-14 lg:w-full lg:max-w-2xl bg-background lg:pb-28">
          
          <div className="relative px-6 py-32 sm:py-40 lg:px-8 lg:py-56 lg:pr-0">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl tracking-[-0.02em]">
                {title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                {subtitle}
              </p>
              <div className="mt-10 flex items-center gap-x-6">
                <a href={primaryButtonHref} className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  {primaryButtonText}
                </a>
                <a href={secondaryButtonHref} className="text-sm font-semibold leading-6 text-foreground group">
                  {secondaryButtonText} <span aria-hidden="true" className="group-hover:translate-x-1 inline-block transition-transform duration-300">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-muted lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="aspect-[3/2] object-cover lg:aspect-auto lg:h-full lg:w-full hover:scale-105 transition-transform duration-1000"
          src={imageUrl}
          alt={imageAlt}
        />
      </div>
    </div>
  );
}
