import { useState } from 'react';

export default function Projects() {
  const [activeModal, setActiveModal] = useState(null);

  const projectData = [
    {
      id: 1,
      name: "E-Commerce Nexus Platform",
      image: "https://via.placeholder.com/400x250",
      stack: "React, Tailwind CSS, Node.js, Express, MongoDB",
      desc: "A fast, production-ready storefront platform featuring persistent state carts, modern route protection schemes, and an optimized dashboard module.",
      live: "https://example-live.com",
      github: "https://github.com/example-client",
      challenges: "Handling rapid client-side mutations asynchronously without dropping state accuracy during heavy cache re-fetches.",
      future: "Plan to plug in fully offline local sync via Workbox Service Workers and support custom multi-currency checkouts."
    },
    {
      id: 2,
      name: "Agile Task Tracker Matrix",
      image: "https://via.placeholder.com/400x250",
      stack: "React, Tailwind CSS, Firebase Firestore",
      desc: "Kanban style task distribution workspace designed for swift team collaboration, featuring reactive updates and interactive sorting.",
      live: "https://example-live.com",
      github: "https://github.com/example-client",
      challenges: "Setting up continuous structural synchronization listeners across simultaneous active dynamic sockets without rate-limiting thresholds.",
      future: "Incorporate subtask breakdowns, timeline gantt structures, and customized automated Slack alert templates."
    },
    {
      id: 3,
      name: "ClimaCast Interactive Hub",
      image: "https://via.placeholder.com/400x250",
      stack: "React, Tailwind CSS, OpenWeather API",
      desc: "Geo-targeted metrics suite highlighting continuous multi-day weather predictions, intuitive charts, and local historical index tracking.",
      live: "https://example-live.com",
      github: "https://github.com/example-client",
      challenges: "Managing structural layout rendering smoothly while resolving unstable third-party data payloads.",
      future: "Integrate fine-grain air particulate tracking and micro-location radar feeds."
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-950 text-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center border-b-4 border-teal-400 w-fit mx-auto pb-2 mb-12">Selected Projects</h2>
        
        {/* Project Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project) => (
            <div key={project.id} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 flex flex-col justify-between">
              <img src={project.image} alt={project.name} className="w-full h-48 object-cover" />
              <div className="p-5 flex-grow flex flex-col justify-between">
                <h3 className="text-xl font-bold text-slate-100 mb-4">{project.name}</h3>
                <button 
                  onClick={() => setActiveModal(project)}
                  className="w-full mt-4 bg-slate-800 text-teal-400 border border-teal-400/30 hover:bg-teal-400 hover:text-slate-950 font-medium py-2 rounded transition-all duration-200"
                >
                  View More / Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Detail Modal Panel */}
        {activeModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 max-w-2xl w-full rounded-2xl border border-slate-700 p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative">
              <button 
                onClick={() => setActiveModal(null)} 
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl font-bold focus:outline-none"
              >
                ✕
              </button>
              <h3 className="text-2xl font-bold text-teal-400 mb-4">{activeModal.name}</h3>
              <p className="text-sm text-slate-400 mb-4"><strong>Tech Stack:</strong> {activeModal.stack}</p>
              
              <div className="space-y-4 text-slate-300 text-sm sm:text-base">
                <div>
                  <h4 className="font-semibold text-white">Description:</h4>
                  <p className="text-slate-400">{activeModal.desc}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Challenges Faced:</h4>
                  <p className="text-slate-400">{activeModal.challenges}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Future Improvements:</h4>
                  <p className="text-slate-400">{activeModal.future}</p>
                </div>
              </div>

              {/* Resource Links */}
              <div className="mt-8 flex gap-4">
                <a href={activeModal.live} target="_blank" rel="noreferrer" className="flex-1 text-center bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold py-2 rounded transition-colors">Live Link</a>
                <a href={activeModal.github} target="_blank" rel="noreferrer" className="flex-1 text-center bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold py-2 rounded transition-colors">Client Code</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}