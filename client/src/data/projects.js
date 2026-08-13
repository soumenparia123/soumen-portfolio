// Edit this file to update your project showcase.
// Replace `image` paths with real screenshots in /src/assets/projects/
// Replace github / demo placeholders with your real links.
// Set `featured: true` on exactly one project for the cinematic large layout.

export const projects = [
  {
    id: "full-stack-app",
    number: "01",
    title: "Full-Stack Application",
    description:
      "A complete full-stack web application with a React frontend, an Express/Node.js REST API, and a MySQL database — covering the whole request lifecycle from UI to persistence.",
    tech: ["React", "Node.js", "Express.js", "SQL"],
    image: "/projects/full-stack-app.jpg",
    github: "https://github.com/your-username/REPLACE_ME",
    demo: "https://REPLACE_ME.example.com",
    featured: true,
  },
  {
    id: "krishak-sathi",
    number: "02",
    title: "Krishak Sathi",
    description:
      "A farmer-assistance web app exploring AI/ML concepts to help users make informed agricultural decisions, built with React and JavaScript.",
    tech: ["React", "JavaScript", "AI/ML Concepts"],
    image: "/projects/krishak-sathi.jpg",
    github: "https://github.com/your-username/REPLACE_ME",
    demo: "https://REPLACE_ME.example.com",
    featured: false,
  },
  {
    id: "health-sathi",
    number: "03",
    title: "Health Sathi",
    description:
      "A healthcare-focused application built with React and JavaScript, integrating external APIs to surface useful health information to users.",
    tech: ["React", "JavaScript", "API Integration"],
    image: "/projects/health-sathi.jpg",
    github: "https://github.com/your-username/REPLACE_ME",
    demo: "https://REPLACE_ME.example.com",
    featured: false,
  },
  {
    id: "bigbasket-clone",
    number: "04",
    title: "BigBasket Clone",
    description:
      "A front-end clone of the BigBasket grocery platform, focused on responsive layout, componentization, and interactive UI built with React and Bootstrap.",
    tech: ["React", "JavaScript", "Bootstrap"],
    image: "/projects/bigbasket-clone.jpg",
    github: "https://github.com/your-username/REPLACE_ME",
    demo: "https://REPLACE_ME.example.com",
    featured: false,
  },
  {
    id: "myntra-clone",
    number: "05",
    title: "Myntra Clone",
    description:
      "A pixel-conscious front-end clone of the Myntra fashion e-commerce site, built with vanilla HTML, CSS and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/myntra-clone.jpg",
    github: "https://github.com/your-username/REPLACE_ME",
    demo: "https://REPLACE_ME.example.com",
    featured: false,
  },
  {
    id: "todo-app",
    number: "06",
    title: "TODO Application",
    description:
      "A clean, fast task-management app built with React, demonstrating component state, list rendering and CRUD interactions entirely on the client.",
    tech: ["React", "JavaScript", "CSS"],
    image: "/projects/todo-app.jpg",
    github: "https://github.com/your-username/REPLACE_ME",
    demo: "https://REPLACE_ME.example.com",
    featured: false,
  },
];

export const featuredProject = projects.find((p) => p.featured) || projects[0];
export const otherProjects = projects.filter((p) => p.id !== featuredProject.id);
