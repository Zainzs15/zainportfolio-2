import type { IconType } from 'react-icons';
import {
  SiCss,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from 'react-icons/si';
import {
  HiOutlineCommandLine,
  HiOutlineCpuChip,
  HiOutlineCursorArrowRays,
  HiOutlineKey,
  HiOutlineRectangleGroup,
  HiOutlineServerStack,
  HiOutlineSwatch,
} from 'react-icons/hi2';
import { VscCode } from 'react-icons/vsc';
import { skillGroups, type SkillIcon } from '../data/site';
import { Reveal } from './Reveal';

const ICONS: Record<SkillIcon, IconType> = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  vite: SiVite,
  tailwind: SiTailwindcss,
  layout: HiOutlineRectangleGroup,
  design: HiOutlineSwatch,
  node: SiNodedotjs,
  express: SiExpress,
  api: HiOutlineServerStack,
  integration: HiOutlineCpuChip,
  auth: HiOutlineKey,
  architecture: HiOutlineCommandLine,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  git: SiGit,
  github: SiGithub,
  vscode: VscCode,
  cursor: HiOutlineCursorArrowRays,
  vercel: SiVercel,
};

export function Skills() {
  return (
    <section id="skills" className="section section--band">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2>A toolkit arranged by the work it does.</h2>
          <p className="section-intro">
            Frontend, backend, data, and the tools I use to design, build, and ship. Grouped by
            practice — not by a percentage.
          </p>
        </Reveal>

        <div className="skills-layout">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.05} className="skill-group">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => {
                  const Icon = ICONS[item.icon];
                  return (
                    <li key={item.name}>
                      <Icon aria-hidden />
                      <span>{item.name}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
