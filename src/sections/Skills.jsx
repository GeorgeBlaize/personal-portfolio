// src/sections/Skills.jsx

const skillsData = [
  {
    title: "Frontend",
    skills: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Next.js",
      "Redux",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "REST APIs",
      "GraphQL",
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "AWS",
      "Firebase",
      "Figma",
      "Vercel",
      "Linux",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0a1120] text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold tracking-tight mb-4">
            Skills & Technologies
          </h2>
          <p className="text-xl text-slate-400">
            Tools and technologies I work with
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((category, index) => (
            <div
              key={index}
              className="bg-[#111a2e] p-12 rounded-[32px] border border-slate-800"
            >
              <h3 className="text-2xl font-semibold text-[#38bdf8] mb-10">
                {category.title}
              </h3>
              
              {/* Flexbox container for skills tags */}
              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="bg-[#1e293b] text-slate-300 text-base font-medium px-6 py-2.5 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}