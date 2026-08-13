import Reveal from "../animations/Reveal";
import ProjectCard from "../components/ProjectCard";
import { featuredProject, otherProjects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">03_projects</p>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Things I&rsquo;ve <span className="gradient-text">built</span>
          </h2>
          <p className="mt-4 max-w-xl text-ink-muted">
            A selection of projects spanning front-end clones, full-stack
            builds and small product experiments.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <ProjectCard project={featuredProject} featured />
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, i) => (
            <Reveal key={project.id} delay={0.05 * i}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
