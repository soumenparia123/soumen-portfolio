import Reveal from "../animations/Reveal";
import TiltCard from "../components/TiltCard";
import { PROFILE } from "../data/site";

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">01_about</p>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              The developer <span className="gradient-text">behind the code</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-ink-muted leading-relaxed">
              I&rsquo;m {PROFILE.name}, a Computer Science student specializing in
              AI &amp; Machine Learning at JIS College of Engineering, based in{" "}
              {PROFILE.location}. My journey into development started with
              curiosity about how interfaces come together — and grew into
              building complete, working applications across the stack.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-4 max-w-xl text-ink-muted leading-relaxed">
              I spend most of my time in the React ecosystem, shaping
              interfaces with Tailwind CSS and bringing them to life with
              Framer Motion and Three.js, while building the APIs and
              databases that power them with Node.js, Express and SQL.
            </p>
          </Reveal>

          <Reveal delay={0.26} className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoBlock title="Currently learning" text="Advanced React patterns, 3D web experiences and AI/ML fundamentals." />
            <InfoBlock title="Development interests" text="Interactive frontend engineering, full-stack architecture and creative web experiences." />
            <InfoBlock title="Career goal" text="Growing into a full-stack developer who builds thoughtful, high-craft products." />
            <InfoBlock title="Education" text="B.Tech CSE (AIML), JIS College of Engineering — 2024–2028." />
          </Reveal>
        </div>

        <Reveal delay={0.2} className="flex items-center justify-center">
          <TiltCard className="w-full max-w-sm p-8" maxTilt={12}>
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6 h-28 w-28 rounded-full bg-gradient-to-br from-accent-blue to-accent-violet p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-base font-display text-3xl font-semibold text-ink">
                  SP
                </div>
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">
                {PROFILE.name}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-accent-teal">
                Full-Stack Developer
              </p>
              <p className="mt-4 text-sm text-ink-muted">{PROFILE.role}</p>

              <div className="mt-6 w-full border-t border-white/10 pt-6">
                <p className="font-mono text-xs text-ink-faint">
                  <span className="text-accent-teal">$</span> whoami
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  student · builder · designer-minded developer
                </p>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

function InfoBlock({ title, text }) {
  return (
    <div className="glass rounded-xl p-5">
      <p className="font-mono text-xs uppercase tracking-wider text-accent-blue">
        {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
    </div>
  );
}
