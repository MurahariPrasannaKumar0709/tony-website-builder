"use client";

import React, { useState } from 'react';
import { X, Layout, Briefcase, Type, Info } from 'lucide-react';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (project: { name: string; type: string; industry: string }) => void;
}

export default function CreateProjectModal({ isOpen, onClose, onSubmit }: CreateProjectModalProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Landing Page');
  const [industry, setIndustry] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !industry) return;
    onSubmit({ name, type, industry });
    // Reset form
    setName('');
    setIndustry('');
    setType('Landing Page');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-zinc-900 border border-border rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground hover:bg-zinc-800 rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 bg-primary/20 text-primary rounded-xl flex items-center justify-center">
              <Layout size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Create New Project</h2>
              <p className="text-sm text-muted-foreground">Define your website basics to proceed.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="proj-name" className="block text-sm font-medium text-muted-foreground mb-1.5 flex items-center gap-2">
                <Type size={14} /> Project Name
              </label>
              <input
                id="proj-name"
                type="text"
                required
                className="w-full bg-zinc-800/50 border border-border rounded-lg px-4 py-2.5 text-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                placeholder="e.g. My Coffee Shop"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-type" className="block text-sm font-medium text-muted-foreground mb-1.5 flex items-center gap-2">
                  <Layout size={14} /> Website Type
                </label>
                <select
                  id="proj-type"
                  className="w-full bg-zinc-800/50 border border-border rounded-lg px-4 py-2.5 text-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all appearance-none cursor-pointer"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option>Landing Page</option>
                  <option>Dashboard</option>
                  <option>Portfolio</option>
                  <option>E-commerce</option>
                </select>
              </div>
              <div>
                <label htmlFor="proj-industry" className="block text-sm font-medium text-muted-foreground mb-1.5 flex items-center gap-2">
                  <Briefcase size={14} /> Industry
                </label>
                <input
                  id="proj-industry"
                  type="text"
                  required
                  className="w-full bg-zinc-800/50 border border-border rounded-lg px-4 py-2.5 text-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                  placeholder="e.g. SaaS, Food, NFT"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                />
              </div>
            </div>

            <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 flex gap-3">
              <Info className="text-primary shrink-0 mt-0.5" size={16} />
              <p className="text-xs text-primary/80 leading-relaxed">
                After creation, you'll be redirected to the AI Workspace to refine your layout and components in real-time.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-lg border border-border text-foreground hover:bg-zinc-800 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-2 px-8 py-2.5 rounded-lg bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all font-bold"
              >
                Create Website
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
