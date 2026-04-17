import React from 'react';
import NavbarCentered from '@ui/navbar/NavbarCentered'; 
import HeroSplit from '@ui/hero/HeroSplit';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      {/* 
        This is a static landing page for the AI Website Builder platform itself.
        The dynamic generated websites would be rendered in the /editor route!
      */}
      <NavbarCentered logoText="Tony AI Builder" loginHref="/login" />
      <div className="flex-1">
        <HeroSplit 
          title="Build Websites Deterministically with AI"
          subtitle="Stop playing slot machines with UI generation. Enter a prompt and let our custom LangGraph pipeline orchestrate a perfect, editable, z-index-safe component tree."
          primaryButtonText="Start Generating"
          primaryButtonHref="/login"
          secondaryButtonText="Read the Docs"
        />
      </div>
    </main>
  );
}
