'use client';

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'HTML5 & CSS3', level: 95, color: 'from-orange-400 to-red-500' },
      { name: 'JavaScript', level: 88, color: 'from-yellow-400 to-orange-500' },
      { name: 'TypeScript', level: 80, color: 'from-blue-400 to-blue-600' },
      { name: 'React.js', level: 90, color: 'from-cyan-400 to-blue-500' },
      { name: 'Next.js', level: 85, color: 'from-gray-400 to-gray-600' },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 80, color: 'from-green-400 to-green-600' },
      { name: 'Express.js', level: 78, color: 'from-gray-300 to-gray-500' },
      { name: 'REST APIs', level: 85, color: 'from-purple-400 to-purple-600' },
      { name: 'Firebase', level: 75, color: 'from-yellow-400 to-orange-400' },
    ],
  },
  {
    title: 'Database',
    icon: '🗄️',
    skills: [
      { name: 'MongoDB', level: 80, color: 'from-green-500 to-green-700' },
      { name: 'MySQL', level: 72, color: 'from-blue-500 to-blue-700' },
      { name: 'Firebase DB', level: 75, color: 'from-amber-400 to-orange-500' },
    ],
  },
  {
    title: 'Tools & Others',
    icon: '🛠️',
    skills: [
      { name: 'Git & GitHub', level: 88, color: 'from-gray-400 to-gray-600' },
      { name: 'Tailwind CSS', level: 90, color: 'from-teal-400 to-cyan-600' },
      { name: 'Bootstrap', level: 85, color: 'from-purple-500 to-violet-600' },
      { name: 'Postman', level: 80, color: 'from-orange-400 to-red-500' },
    ],
  },
];

const languages = [
  { name: 'JavaScript', badge: 'JS', color: 'bg-yellow-400 text-black' },
  { name: 'TypeScript', badge: 'TS', color: 'bg-blue-500 text-white' },
  { name: 'Python', badge: 'PY', color: 'bg-blue-600 text-white' },
  { name: 'Java', badge: 'JV', color: 'bg-red-500 text-white' },
  { name: 'PHP', badge: 'PHP', color: 'bg-indigo-500 text-white' },
  { name: 'C', badge: 'C', color: 'bg-slate-600 text-white' },
  { name: 'C++', badge: 'C++', color: 'bg-slate-700 text-white' },
];

function SkillBar({ name, level, color }: Skill) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-slate-300 text-sm font-medium">{name}</span>
        <span className="text-cyan-400 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000`}
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">What I Know</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Skills</h2>
          <div className="section-line mx-auto" />
        </div>

        {/* Skill category cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="glass-card p-6 hover:scale-[1.01] transition-transform duration-300">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="text-white font-semibold text-lg">{cat.title}</h3>
              </div>
              {cat.skills.map((skill) => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="glass-card p-8 text-center">
          <h3 className="text-white font-semibold text-lg mb-6">Programming Languages</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5 cursor-default"
              >
                <span className={`w-7 h-7 rounded-md ${lang.color} flex items-center justify-center text-xs font-bold`}>
                  {lang.badge}
                </span>
                <span className="text-slate-300 text-sm font-medium">{lang.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
