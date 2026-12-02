import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { filters, projects, type ProjectFilter, type ProjectItem } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetails } from './ProjectDetails';
import { Reveal } from './Reveal';

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [active, setActive] = useState<ProjectItem | null>(null);
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((project) => project.filters.includes(filter));
  }, [filter]);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const project = projects.find((item) => item.id === id);
      if (project) {
        setFilter('all');
        setActive(project);
      }
    };
    window.addEventListener('open-project', onOpen);
    return () => window.removeEventListener('open-project', onOpen);
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <div className="section-head">
            <h2>Featured projects</h2>
            <p>
              Client websites, web applications, and browser-based games — one collection. Every
              project stays available under All Projects.
            </p>
          </div>
        </Reveal>

        <div className="filters" role="toolbar" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? 'is-active' : undefined}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>

        <motion.div className="projects-grid" layout={!reduce}>
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                key={project.id}
                className="project-slot"
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} onOpen={setActive} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetails project={active} onClose={() => setActive(null)} />
    </section>
  );
}
