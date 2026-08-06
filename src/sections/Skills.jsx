// src/sections/Skills.jsx
import { FaGithub, FaProjectDiagram } from 'react-icons/fa';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiDaisyui,
  SiReactrouter,
  SiReactquery,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiJsonwebtokens,
  SiStripe,
  SiGit,
  SiDocker,
  SiFirebase,
  SiVercel,
  SiNetlify,
  SiCplusplus,
  SiPython,
  SiScikitlearn,
} from 'react-icons/si';

// Sourced from actual repos on github.com/GeorgeBlaize (package.json / README tech
// stacks) rather than a generic list, so this reflects what's actually been shipped.
const skillsData = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'DaisyUI', icon: SiDaisyui },
      { name: 'React Router', icon: SiReactrouter },
      { name: 'TanStack Query', icon: SiReactquery },
      { name: 'Framer Motion', icon: SiFramer },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Prisma', icon: SiPrisma },
      { name: 'JWT Auth', icon: SiJsonwebtokens },
      { name: 'Stripe API', icon: SiStripe },
      { name: 'REST APIs', icon: FaProjectDiagram },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: FaGithub },
      { name: 'Docker', icon: SiDocker },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Netlify', icon: SiNetlify },
    ],
  },
  {
    title: 'Programming & Data',
    skills: [
      { name: 'C++', icon: SiCplusplus },
      { name: 'Python', icon: SiPython },
      { name: 'scikit-learn', icon: SiScikitlearn },
      { name: 'Data Structures & Algorithms', icon: FaProjectDiagram },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0a1120] text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold tracking-tight mb-4">
            Skills & Technologies
          </h2>
          <p className="text-xl text-slate-400">
            Tools and technologies I actually ship with
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((category) => (
            <div
              key={category.title}
              className="bg-[#111a2e] p-8 sm:p-10 rounded-[32px] border border-slate-800"
            >
              <h3 className="text-2xl font-semibold text-[#38bdf8] mb-8">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map(({ name, icon: Icon }) => (
                  <div
                    key={name}
                    className="flex items-center gap-2 bg-[#1e293b] text-slate-300 text-sm font-medium px-4 py-3 rounded-xl whitespace-nowrap"
                  >
                    <Icon className="text-teal-400 text-lg flex-shrink-0" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
