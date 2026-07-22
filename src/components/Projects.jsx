import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="work" className="projects">
      <div className="projects__intro">
        <p className="eyebrow font-mono">FIELD LOG</p>
        <h2 className="section-title">Projects in orbit</h2>
      </div>

      <div className="projects__path" aria-hidden="true" />

      <div className="projects__list">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
