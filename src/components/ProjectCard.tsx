import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project; key?: string }) {
  return (
    <article className="flex flex-col border border-white/10 bg-obsidian">
      <a
        href={project.liveUrl ?? project.codeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title}`}
        className="block aspect-[16/10] overflow-hidden border-b border-white/10"
      >
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </a>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="text-[10px] font-mono uppercase tracking-widest text-brutal-red">{project.kind}</p>
        <h3 className="text-3xl font-display">{project.title}</h3>
        <p className="text-sm text-white/60 leading-relaxed">{project.description}</p>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="border border-white/10 px-2 py-1 text-[10px] font-mono uppercase tracking-widest text-white/60">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex gap-6 pt-4 border-t border-white/10 text-xs font-mono uppercase tracking-widest">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brutal-red transition-colors">
              Open <ArrowUpRight size={14} />
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
              <Github size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
