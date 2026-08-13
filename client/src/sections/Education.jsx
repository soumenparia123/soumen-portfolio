import Reveal from "../animations/Reveal";
import Counter from "../components/Counter";
import TiltCard from "../components/TiltCard";
import { education, stats } from "../data/experience";

export default function Education() {
  return (
    <section id="education" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">05_education</p>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Academic <span className="gradient-text">background</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 md:grid-cols-[1fr_1fr]">
          <div className="space-y-6">
            {education.map((edu, i) => (
              <Reveal key={edu.id} delay={i * 0.1}>
                <TiltCard maxTilt={6} className="p-7">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-teal">
                    {edu.date}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{edu.institution}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {edu.description}
                  </p>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <div>
            <Reveal>
              <p className="mb-6 font-mono text-xs uppercase tracking-widest text-ink-faint">
                Developer stats
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <Reveal key={stat.id} delay={i * 0.08}>
                  <div className="glass rounded-2xl p-6 text-center">
                    <Counter value={stat.value} suffix={stat.suffix} />
                    <p className="mt-2 text-xs uppercase tracking-wide text-ink-muted">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
