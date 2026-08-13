import Reveal from "../animations/Reveal";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">04_experience</p>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Where I&rsquo;ve <span className="gradient-text">trained</span>
          </h2>
        </Reveal>

        <div className="relative mt-14 space-y-10 border-l border-white/10 pl-8">
          {experience.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 0.1} className="relative">
              <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-blue shadow-glow-blue" />
              <div className="glass rounded-2xl p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-accent-teal">
                  {exp.date}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {exp.role}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{exp.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {exp.description}
                </p>
                {exp.technologies?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
