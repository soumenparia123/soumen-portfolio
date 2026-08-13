import { SOCIAL_LINKS } from "../data/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-ink-faint md:flex-row md:px-10">
        <p className="font-mono">
          © {new Date().getFullYear()} Soumen Paria. Built with React &amp;
          Three.js.
        </p>
        <div className="flex gap-5 font-mono text-xs uppercase tracking-wide">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.twitter}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink"
          >
            X
          </a>
          <a href={`mailto:${SOCIAL_LINKS.email}`} className="hover:text-ink">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
