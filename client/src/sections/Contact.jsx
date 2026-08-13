import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from "react-icons/fi";
import Reveal from "../animations/Reveal";
import MagneticButton from "../animations/MagneticButton";
import { SOCIAL_LINKS } from "../data/site";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data.message || "Something went wrong. Please try again.",
        );
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr] md:px-10">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">06_contact</p>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              Let&rsquo;s <span className="gradient-text">build something</span>
            </h2>
            <p className="mt-4 max-w-sm text-ink-muted">
              Have a project, an internship opportunity, or just want to say hi?
              My inbox is open.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 flex flex-col gap-4">
            <ContactLink
              href={`mailto:${SOCIAL_LINKS.email}`}
              icon={<FiMail />}
            >
              {SOCIAL_LINKS.email}
            </ContactLink>
            <ContactLink href={SOCIAL_LINKS.github} icon={<FiGithub />}>
              GitHub
            </ContactLink>
            <ContactLink href={SOCIAL_LINKS.linkedin} icon={<FiLinkedin />}>
              LinkedIn
            </ContactLink>
            <ContactLink href={SOCIAL_LINKS.twitter} icon={<FiTwitter />}>
              X (Twitter)
            </ContactLink>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-7 md:p-9"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <Field
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              className="mt-5"
              required
            />
            <Field
              label="Message"
              name="message"
              as="textarea"
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="mt-5"
              required
            />

            <MagneticButton
              type="submit"
              disabled={status === "sending"}
              className="mt-7 w-full rounded-full bg-gradient-to-r from-accent-blue to-accent-violet py-3 font-mono text-sm uppercase tracking-wider text-base shadow-glow-blue disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </MagneticButton>

            {status === "success" && (
              <p className="mt-4 text-center text-sm text-accent-teal">
                Message sent — thanks for reaching out!
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 text-center text-sm text-red-400">
                {errorMsg || "Couldn't send your message. Please try again."}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  as = "input",
  type = "text",
  className = "",
  ...props
}) {
  const Component = as;
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block font-mono text-xs uppercase tracking-wide text-ink-muted">
        {label}
      </span>
      <Component
        id={name}
        name={name}
        type={as === "input" ? type : undefined}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-accent-blue"
        {...props}
      />
    </label>
  );
}

function ContactLink({ href, icon, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-cursor-hover
      className="glass flex items-center gap-3 rounded-xl px-5 py-4 text-sm text-ink-muted transition-colors hover:text-ink"
    >
      <span className="text-accent-blue">{icon}</span>
      {children}
    </a>
  );
}
