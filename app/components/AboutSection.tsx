'use client';

import { User, Code2, Briefcase, Heart } from 'lucide-react';

const highlights = [
  { icon: Code2, label: 'Languages', value: '8+' },
  { icon: Briefcase, label: 'Projects', value: '3+' },
  { icon: User, label: 'Experience', value: '2y+' },
  { icon: Heart, label: 'Passion', value: '∞' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">Who I Am</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="section-line mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar / visual */}
          <div className="flex justify-center">
            <div className="relative float-animation">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 blur-xl opacity-30 scale-105" />
              {/* Avatar box */}
              <div className="relative w-64 h-64 rounded-2xl gradient-border overflow-hidden glass-card flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-[#0f1628] to-[#1a0a3e] flex flex-col items-center justify-center gap-4 p-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg pulse-glow">
                    RA
                  </div>
                  <div className="text-center">
                    <p className="text-white font-semibold text-lg">MD Rohul Amin</p>
                    <p className="text-cyan-400 text-sm mt-1">Web Developer</p>
                    <p className="text-slate-500 text-xs mt-1">Dhaka, Bangladesh 🇧🇩</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="space-y-6">
            <p className="text-slate-300 leading-relaxed text-base">
              I&apos;m a passionate Web Developer focused on building responsive and scalable
              web applications using modern frontend and backend technologies. I specialize
              in creating clean user interfaces, integrating APIs, and crafting efficient
              web solutions with maintainable code architecture.
            </p>
            <p className="text-slate-400 leading-relaxed text-base">
              Currently pursuing my BSc in Computer Science & Engineering at{' '}
              <span className="text-cyan-400 font-medium">Daffodil International University</span>.
              I combine academic knowledge with real-world freelance experience to deliver
              high-quality digital products.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {['React.js', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-medium text-cyan-400 border border-cyan-400/30 bg-cyan-400/5"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href="mailto:rohul051@gmail.com"
                className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90 transition-opacity"
              >
                Get In Touch
              </a>
              <a
                href="https://github.com/rohul051"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-lg text-sm font-semibold text-slate-300 border border-white/10 hover:border-cyan-400/40 hover:text-white transition-all"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {highlights.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="glass-card p-6 text-center hover:scale-105 transition-transform duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center mx-auto mb-3">
                <Icon size={20} className="text-cyan-400" />
              </div>
              <p className="text-2xl font-bold gradient-text">{value}</p>
              <p className="text-slate-500 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
