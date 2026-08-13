import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowDown,
  FiTwitter,
} from "react-icons/fi";
import HeroCanvas from "../three/HeroCanvas";
import MagneticButton from "../animations/MagneticButton";
import { RESUME_PATH, SOCIAL_LINKS } from "../data/site";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-base"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade" />
      <HeroCanvas />

      <div className="pointer-events-none absolute inset-0 bg-glow-radial" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-24 md:px-10"
      >
        <motion.p variants={item} className="eyebrow mb-5">
          welcome_to_my_portfolio
        </motion.p>

        <motion.p variants={item} className="font-mono text-sm text-ink-muted">
          Hi, I&rsquo;m
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-2 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          <span className="gradient-text">SOUMEN PARIA</span>
        </motion.h1>

        <motion.h2
          variants={item}
          className="mt-4 max-w-2xl font-display text-xl text-ink/90 md:text-2xl"
        >
          CSE (AIML) Student &amp; Full-Stack Developer
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg"
        >
          I build modern, responsive and interactive web applications using
          React, Node.js, Express and SQL.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            onClick={scrollToProjects}
            className="glass-border-glow rounded-full bg-white/[0.04] px-7 py-3 font-mono text-sm uppercase tracking-wider text-ink shadow-glow-blue"
          >
            View My Work
          </MagneticButton>

          <MagneticButton
            as="a"
            href={RESUME_PATH}
            download
            className="rounded-full border border-white/15 px-7 py-3 font-mono text-sm uppercase tracking-wider text-ink-muted hover:text-ink"
          >
            Download Resume
          </MagneticButton>
        </motion.div>

        <motion.div variants={item} className="mt-10 flex items-center gap-5">
          <SocialIcon href={SOCIAL_LINKS.github} label="GitHub">
            <FiGithub />
          </SocialIcon>
          <SocialIcon href={SOCIAL_LINKS.linkedin} label="LinkedIn">
            <FiLinkedin />
          </SocialIcon>
          <SocialIcon href={SOCIAL_LINKS.twitter} label="X (Twitter)">
            <FiTwitter />
          </SocialIcon>
          <SocialIcon href={`mailto:${SOCIAL_LINKS.email}`} label="Email">
            <FiMail />
          </SocialIcon>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={scrollToProjects}
        aria-label="Scroll to projects"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ink-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <FiArrowDown size={22} />
      </motion.button>
    </section>
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      data-cursor-hover
      className="glass flex h-10 w-10 items-center justify-center rounded-full text-lg text-ink-muted transition-colors hover:text-accent-blue"
    >
      {children}
    </a>
  );
}
