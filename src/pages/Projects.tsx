import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div className="px-6 md:px-12 pt-32 pb-20 space-y-20">
      <div className="max-w-7xl mx-auto space-y-4">
        <h1 className="text-6xl md:text-8xl font-display tracking-tighter">PROJECTS.</h1>
        <p className="text-white/60 font-mono uppercase tracking-widest text-xs">Apps / Games / Tools</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
