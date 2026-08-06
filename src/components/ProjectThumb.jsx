// src/components/ProjectThumb.jsx
// No real project screenshots yet, so render a clean gradient card with the
// project name instead of relying on an external placeholder image service.
export default function ProjectThumb({ project, className = '' }) {
  return (
    <div
      className={`w-full bg-gradient-to-br ${project.gradient} flex items-center justify-center px-6 text-center ${className}`}
    >
      <span className="text-white font-extrabold text-2xl sm:text-3xl tracking-tight drop-shadow-sm">
        {project.name}
      </span>
    </div>
  );
}
