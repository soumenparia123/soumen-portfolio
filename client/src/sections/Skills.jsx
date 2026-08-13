import Reveal from "../animations/Reveal";
import TiltCard from "../components/TiltCard";
import SkillIcon from "../components/SkillIcon";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">02_skills</p>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            My <span className="gradient-text">technology ecosystem</span>
          </h2>
          <p className="mt-4 max-w-xl text-ink-muted">
            Tools and languages I use to take an idea from an interface
            sketch to a running full-stack application.
          </p>
        </Reveal>

        <div className="mt-14 space-y-12">
          {skillGroups.map((group, gi) => (
            <div key={group.label}>
              <Reveal delay={gi * 0.05}>
                <p className="mb-5 font-mono text-xs uppercase tracking-widest text-ink-faint">
                  {group.label}
                </p>
              </Reveal>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {group.skills.map((skill, i) => (
                  <Reveal key={skill.name} delay={gi * 0.05 + i * 0.04}>
                    <TiltCard
                      maxTilt={14}
                      className="flex h-32 flex-col items-center justify-center gap-3 p-4 text-center transition-shadow hover:shadow-glow-blue"
                    >
                      <SkillIcon
                        name={skill.icon}
                        className="text-3xl text-accent-blue transition-colors group-hover:text-accent-violet"
                      />
                      <span className="text-sm text-ink">{skill.name}</span>
                    </TiltCard>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
