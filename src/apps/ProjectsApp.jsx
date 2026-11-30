import {FiExternalLink} from "react-icons/fi";
import {FaGithub} from "react-icons/fa6";
import {projects} from "../data/portfolioData";

export default function ProjectsApp() {
  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-xl font-bold text-white mb-1">Projects</h1>
      <p className="text-white/50 text-xs mb-6">
        Kumpulan karya yang pernah saya kerjakan ({projects.length} project)
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-cyan-400/40 transition group"
          >
            {/* Preview image */}
            <div className="relative h-36 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/600x300/1e293b/64748b?text=" +
                    encodeURIComponent(project.title);
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="text-white font-semibold text-sm mb-1">
                {project.title}
              </h3>
              <p className="text-white/60 text-xs leading-relaxed mb-3 line-clamp-2">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-400/30 text-purple-200 text-[10px] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-2">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/30 text-cyan-200 text-xs font-medium transition"
                >
                  <FiExternalLink size={12} /> Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-xs font-medium transition"
                >
                  <FaGithub size={12} /> GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
