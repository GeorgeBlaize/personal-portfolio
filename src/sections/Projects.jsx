import { Link } from 'react-router-dom';
import projects from '../data/projects';
import ProjectThumb from '../components/ProjectThumb';

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-950 text-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center border-b-4 border-teal-400 w-fit mx-auto pb-2 mb-4">Selected Projects</h2>
        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-12">
          A few full-stack apps I've built end to end, client and server both included.
        </p>

        {/* Project Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 flex flex-col justify-between hover:border-teal-400/40 transition-colors duration-200">
              <ProjectThumb project={project} className="h-48" />
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-100">{project.name}</h3>
                  <p className="text-sm text-slate-400 mt-1">{project.tagline}</p>
                </div>
                <Link
                  to={`/projects/${project.slug}`}
                  className="w-full text-center mt-4 bg-slate-800 text-teal-400 border border-teal-400/30 hover:bg-teal-400 hover:text-slate-950 font-medium py-2 rounded transition-all duration-200"
                >
                  View More / Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
