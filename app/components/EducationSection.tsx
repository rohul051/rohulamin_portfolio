'use client';

import { GraduationCap, Award } from 'lucide-react';

interface EducationItem {
  degree: string;
  institution: string;
  board?: string;
  result?: string;
  status?: string;
  period: string;
  emoji: string;
  highlight: boolean;
}

const education: EducationItem[] = [
  {
    degree: 'Bachelor of Science (BSc) in Computer Science & Engineering',
    institution: 'Daffodil International University, Bangladesh',
    status: 'Running',
    period: '2023 – Present',
    emoji: '🎓',
    highlight: true,
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Shahid Buddhijibi Govt. College, Rajshahi',
    board: 'Rajshahi Board',
    result: 'GPA: 5.00',
    period: '2021',
    emoji: '📚',
    highlight: false,
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Rajshahi Education Board Govt. Model School & College',
    board: 'Rajshahi Board',
    result: 'GPA: 5.00',
    period: '2019',
    emoji: '🏫',
    highlight: false,
  },
];

const experience = {
  role: 'Web Developer (Freelance)',
  period: '2024 – Present',
  points: [
    'Developed responsive and modern web applications using React.js and Next.js',
    'Built reusable UI components and optimized frontend performance for better UX',
    'Integrated REST APIs and Firebase services for authentication and real-time data handling',
    'Collaborated with clients to design and implement scalable web solutions',
    'Used Git and GitHub for version control and project management',
  ],
};

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">My Journey</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Education & Experience</h2>
          <div className="section-line mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <GraduationCap size={20} className="text-purple-400" />
              </div>
              <h3 className="text-white font-semibold text-lg">Education</h3>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-cyan-500/30 to-transparent" />

              <div className="space-y-6">
                {education.map((edu, i) => (
                  <div key={i} className="relative pl-14">
                    {/* Timeline dot */}
                    <div className={`absolute left-3 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs ${edu.highlight ? 'border-cyan-400 bg-cyan-400/20' : 'border-purple-400/50 bg-purple-400/10'}`}>
                      <span>{edu.emoji}</span>
                    </div>

                    <div className={`glass-card p-5 ${edu.highlight ? 'border-cyan-400/30' : 'border-white/8'}`}>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="text-white font-medium text-sm leading-snug">{edu.degree}</h4>
                        {edu.status && (
                          <span className="shrink-0 px-2 py-0.5 text-xs rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                            {edu.status}
                          </span>
                        )}
                        {edu.result && (
                          <span className="shrink-0 px-2 py-0.5 text-xs rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                            {edu.result}
                          </span>
                        )}
                      </div>
                      <p className="text-slate-400 text-xs">{edu.institution}</p>
                      {edu.board && <p className="text-slate-500 text-xs mt-0.5">{edu.board}</p>}
                      <p className="text-slate-600 text-xs mt-2 font-mono">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <Award size={20} className="text-cyan-400" />
              </div>
              <h3 className="text-white font-semibold text-lg">Experience</h3>
            </div>

            <div className="glass-card p-6 border-cyan-400/20">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h4 className="text-white font-semibold text-base">{experience.role}</h4>
                  <p className="text-cyan-400 text-xs font-mono mt-1">{experience.period}</p>
                </div>
                <span className="px-2.5 py-1 text-xs rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shrink-0">
                  Freelance
                </span>
              </div>

              <ul className="space-y-3">
                {experience.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-slate-400 text-sm">
                    <span className="text-cyan-400 mt-0.5 shrink-0">▹</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech I use */}
            <div className="glass-card p-5 mt-4">
              <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {['React.js', 'Next.js', 'Node.js', 'MongoDB', 'Firebase', 'REST API', 'Git'].map((t) => (
                  <span key={t} className="px-3 py-1 text-xs rounded-full bg-white/5 text-slate-400 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
