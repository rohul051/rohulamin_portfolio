'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, ChevronDown, ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/app/components/icons';

const TITLES = [
  'Web Developer',
  'Frontend Engineer',
  'Full Stack Developer',
  'React.js Specialist',
  'Next.js Developer',
];

export default function HeroSection() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TITLES[titleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setTitleIdx((prev) => (prev + 1) % TITLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, titleIdx]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20"
    >
      {/* Background gradient orbs */}
      <div className="orb w-96 h-96 bg-cyan-500 top-1/4 -left-24" style={{ animationDelay: '0s' }} />
      <div className="orb w-80 h-80 bg-purple-600 bottom-1/4 -right-16" style={{ animationDelay: '3s' }} />
      <div className="orb w-64 h-64 bg-pink-500 top-3/4 left-1/3" style={{ animationDelay: '5s' }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for Work
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
          MD{' '}
          <span className="gradient-text">Rohul</span>{' '}
          <span className="text-white">Amin</span>
        </h1>

        {/* Typing title */}
        <div className="h-12 flex items-center justify-center mb-6">
          <span className="text-xl md:text-2xl text-cyan-400 font-mono font-medium">
            {displayed}
            <span className="cursor-blink text-cyan-300">|</span>
          </span>
        </div>

        {/* Summary */}
        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Passionate about building responsive, scalable web applications with modern
          frontend & backend technologies. Clean code. Efficient solutions.
        </p>

        {/* Location & contact row */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 mb-10">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-cyan-400" />
            Mirpur 1, Dhaka, Bangladesh
          </span>
          <span className="flex items-center gap-1.5">
            <Mail size={14} className="text-cyan-400" />
            rohul051@gmail.com
          </span>
          <span className="flex items-center gap-1.5">
            <Phone size={14} className="text-cyan-400" />
            01706829254
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5"
          >
            View Projects
            <ExternalLink size={16} />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-slate-300 font-semibold border border-white/10 hover:border-cyan-400/50 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
          >
            Contact Me
            <Mail size={16} />
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-3">
          <a
            href="https://github.com/rohul051"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg glass-card text-slate-400 hover:text-white hover:border-cyan-400/40 transition-all duration-200 text-sm font-medium"
          >
            <GithubIcon size={16} />
            github.com/rohul051
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-600 animate-bounce">
          <ChevronDown size={24} />
        </div>
      </div>
    </section>
  );
}
