'use client';

import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/app/components/icons';

interface Project {
  title: string;
  stack: string;
  description: string[];
  tags: string[];
  gradient: string;
  emoji: string;
}

const projects: Project[] = [
  {
    title: 'E-Commerce Web Application',
    stack: 'React, Node.js, MongoDB',
    emoji: '🛍️',
    gradient: 'from-cyan-500/20 to-blue-600/20',
    description: [
      'Full-stack e-commerce platform with authentication & product management',
      'Responsive UI for desktop and mobile devices',
      'Shopping cart, order management, and secure user authentication',
      'Connected backend APIs with MongoDB for dynamic product handling',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT'],
  },
  {
    title: 'Portfolio Website',
    stack: 'Next.js, Tailwind CSS',
    emoji: '🚀',
    gradient: 'from-purple-500/20 to-pink-600/20',
    description: [
      'Personal portfolio website built with Next.js App Router',
      'Responsive layouts and interactive UI components',
      'Optimized performance and SEO for better visibility',
      'Dark-mode design with modern glassmorphism aesthetics',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Queue Management System',
    stack: 'React, Node.js, MongoDB',
    emoji: '📋',
    gradient: 'from-green-500/20 to-teal-600/20',
    description: [
      'Digital queue/serial management system for banks & service centers',
      'Token generation and real-time queue tracking for customers',
      'Admin dashboard to manage queues, serve customers & monitor wait times',
      'Integrated backend APIs and database for storing queue data',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'Express.js'],
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className={`glass-card p-6 group hover:scale-[1.01] transition-all duration-300 bg-gradient-to-br ${project.gradient} border border-white/10 hover:border-cyan-400/30`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl border border-white/10">
            {project.emoji}
          </div>
          <div>
            <h3 className="text-white font-semibold text-base leading-tight">{project.title}</h3>
            <p className="text-cyan-400/80 text-xs font-mono mt-0.5">{project.stack}</p>
          </div>
        </div>
        <a
          href="https://github.com/rohul051"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 hover:text-cyan-400 transition-colors opacity-0 group-hover:opacity-100"
          aria-label="View on GitHub"
        >
          <GithubIcon size={18} />
        </a>
      </div>

      {/* Description */}
      <ul className="space-y-2 mb-5">
        {project.description.map((point, i) => (
          <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
            <span className="text-cyan-400 mt-0.5 shrink-0">▹</span>
            {point}
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-slate-400 border border-white/8 font-mono"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer link */}
      <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-2">
        <a
          href="https://github.com/rohul051"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-slate-500 hover:text-cyan-400 transition-colors text-xs font-medium"
        >
          <GithubIcon size={13} />
          View Source
          <ExternalLink size={11} />
        </a>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">My Work</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="section-line mx-auto" />
          <p className="text-slate-500 text-sm mt-4 max-w-lg mx-auto">
            A selection of projects I&apos;ve built — each crafted with care and modern technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://github.com/rohul051"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/40 text-sm font-medium transition-all"
          >
            <GithubIcon size={16} />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
