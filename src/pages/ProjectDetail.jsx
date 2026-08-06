import { useParams, Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import projects from '../data/projects';
import ProjectThumb from '../components/ProjectThumb';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-4 pt-24">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <Link to="/#projects" className="text-teal-400 hover:underline">
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 text-white px-4 sm:px-6 pt-28 pb-20">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors mb-8 text-sm font-medium"
        >
          <FaArrowLeft /> Back to Projects
        </Link>

        <ProjectThumb project={project} className="h-56 sm:h-72 rounded-2xl border border-slate-800" />

        <div className="mt-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-teal-400">{project.name}</h1>
          <p className="text-slate-400 mt-2">{project.tagline}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.split(/,|—/).map((tech) => tech.trim()).filter(Boolean).map((tech) => (
              <span key={tech} className="bg-slate-800 text-slate-300 text-xs font-medium px-3 py-1.5 rounded-full">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-10 space-y-8 text-slate-300">
            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Description</h2>
              <p className="leading-relaxed">{project.desc}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Challenges Faced</h2>
              <p className="leading-relaxed text-slate-400">{project.challenges}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Future Improvements</h2>
              <p className="leading-relaxed text-slate-400">{project.future}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 text-center bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold py-3 rounded transition-colors"
            >
              <FaExternalLinkAlt /> Live Site
            </a>
            <a
              href={project.githubClient}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 text-center bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold py-3 rounded transition-colors"
            >
              <FaGithub /> Client Repo
            </a>
            <a
              href={project.githubServer}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 text-center bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold py-3 rounded transition-colors"
            >
              <FaGithub /> Server Repo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
