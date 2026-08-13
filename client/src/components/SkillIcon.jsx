import {
  SiC,
  SiCplusplus,
  SiPython,
  SiOpenjdk,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { FaDatabase, FaCode } from "react-icons/fa";

const ICONS = {
  c: SiC,
  cpp: SiCplusplus,
  python: SiPython,
  java: SiOpenjdk,
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  node: SiNodedotjs,
  express: SiExpress,
  sql: FaDatabase,
  mysql: SiMysql,
  git: SiGit,
  github: SiGithub,
  vscode: FaCode,
};

export default function SkillIcon({ name, className = "" }) {
  const Icon = ICONS[name] || FaDatabase;
  return <Icon className={className} aria-hidden="true" />;
}
