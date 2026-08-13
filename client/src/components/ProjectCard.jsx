import { useState } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import TiltCard from "./TiltCard";

export default function ProjectCard({ project, featured = false }) {
  const [imgError, setImgError] = useState(false);

  return (
    <TiltCard
      maxTilt={featured ? 6 : 10}
      className={`group flex h-full flex-col overflow-hidden ${
        featured ? "md:flex-row" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? "md:w-1/2" : "aspect-[16/10]"
        }`}
      >
        {!imgError ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full min-h-[180px] w-full items-center justify-center bg-gradient-to-br from-white/[0.06] to-transparent">
            <span className="font-mono text-5xl font-semibold text-white/10">
              {project.number}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-base/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 font-mono text-xs text-accent-teal">
          {project.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="font-display text-xl font-semibold text-ink md:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            <FiGithub /> Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm text-ink transition-colors hover:shadow-glow-blue"
          >
            <FiExternalLink /> Live Demo
          </a>
        </div>
      </div>
    </TiltCard>
  );
}
