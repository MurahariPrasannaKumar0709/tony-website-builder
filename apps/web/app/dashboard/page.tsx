"use client";

import React, { useState } from 'react';
import { Plus, Sparkles, Folder, ExternalLink, Clock } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import CreateProjectModal from '@/components/dashboard/CreateProjectModal';
import Link from 'next/link';

export interface Project {
  id: string;
  name: string;
  type: string;
  industry: string;
  updatedAt: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([
    { id: '1', name: 'E-commerce Site', type: 'Landing Page', industry: 'Retail', updatedAt: '2 hours ago' },
    { id: '2', name: 'SaaS Dashboard', type: 'Dashboard', industry: 'Tech', updatedAt: '5 hours ago' },
  ]);

  const handleCreateProject = (newProject: Omit<Project, 'id' | 'updatedAt'>) => {
    const id = Math.random().toString(36).substring(7);
    const project: Project = {
      ...newProject,
      id,
      updatedAt: 'Just now'
    };
    setProjects([project, ...projects]);
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      {/* Existing Projects Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Existing Projects</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <Link 
              key={project.id} 
              href={`/editor/${project.id}`}
              className="group relative flex flex-col justify-between rounded-xl border border-border bg-zinc-900/40 p-5 hover:border-primary/50 transition-all cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink size={16} className="text-primary" />
              </div>
              <div>
                <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <Folder size={20} />
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">{project.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{project.type} • {project.industry}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-wider">
                <Clock size={10} /> {project.updatedAt}
              </div>
            </Link>
          ))}

          {/* New Project Circular Button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex flex-col items-center justify-center rounded-full w-20 h-20 border-2 border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all mt-8 ml-4 self-center group"
          >
            <Plus size={32} className="group-hover:scale-110 transition-transform" />
            <span className="sr-only">New Project</span>
          </button>
        </div>
      </section>

      {/* AI Generation Box at Bottom */}
      <section className="pt-12 border-t border-border/50">
        <div className="relative rounded-2xl bg-zinc-900 border border-border p-8 shadow-xl overflow-hidden max-w-4xl mx-auto">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-30"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-primary font-semibold text-lg mb-4">
              <Sparkles size={24} /> Quick AI Generation Pipeline
            </div>
            <p className="text-sm text-muted-foreground mb-4">Jump straight into a block generation from here.</p>
            <form className="mt-2 flex shadow-sm rounded-xl overflow-hidden bg-background ring-1 ring-border focus-within:ring-primary/50 transition-all">
              <input
                type="text"
                className="block w-full border-0 py-4 pl-6 pr-4 bg-transparent text-foreground placeholder:text-muted-foreground focus:ring-0 sm:text-lg outline-none"
                placeholder="e.g. A premium Hero section for a coffee brand..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button
                type="button"
                className="px-8 py-4 bg-primary font-semibold text-white hover:bg-primary-hover transition-colors shrink-0"
              >
                Generate
              </button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2 text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
              <span>Suggestions:</span>
              <button onClick={() => setPrompt('SaaS Landing Page')} className="hover:text-primary">"SaaS Landing Page"</button>
              <button onClick={() => setPrompt('NFT Marketplace')} className="hover:text-primary">"NFT Marketplace"</button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Integration */}
      <CreateProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreateProject}
      />
    </div>
  );
}
