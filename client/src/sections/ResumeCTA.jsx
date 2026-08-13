import Reveal from "../animations/Reveal";
import MagneticButton from "../animations/MagneticButton";
import { RESUME_PATH } from "../data/site";

export default function ResumeCTA() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <Reveal>
          <div className="glass glass-border-glow flex flex-col items-center gap-6 rounded-3xl p-10 text-center md:p-14">
            <p className="eyebrow">resume.pdf</p>
            <h3 className="font-display text-2xl font-semibold md:text-3xl">
              Want to know more about my journey?
            </h3>
            <MagneticButton
              as="a"
              href={RESUME_PATH}
              download
              className="rounded-full bg-gradient-to-r from-accent-blue to-accent-violet px-8 py-3 font-mono text-sm uppercase tracking-wider text-base shadow-glow-violet"
            >
              Download Resume
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
