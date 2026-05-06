'use client';

import { Mail, Heart } from 'lucide-react';
import { GithubIcon } from '@/app/components/icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              RA
            </div>
            <div>
              <p className="text-white font-semibold text-sm">MD Rohul Amin</p>
              <p className="text-slate-600 text-xs">Web Developer · Dhaka, Bangladesh</p>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6 text-xs text-slate-500">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-cyan-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/rohul051"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-400/40 transition-all"
              aria-label="GitHub"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href="mailto:rohul051@gmail.com"
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-400/40 transition-all"
              aria-label="Email"
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-slate-600 text-xs flex items-center justify-center gap-1.5">
            © {year} MD Rohul Amin. Built with
            <Heart size={11} className="text-pink-500 fill-pink-500" />
            using Next.js & TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
}
