import { HiArrowUpRight } from 'react-icons/hi2';
import type { ProjectItem } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

type Props = {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
};

export function ProjectCard({ project, onOpen }: Props) {
  return (
    <article className="project-card">
      <button
        type="button"
        className="project-media"
        onClick={() => onOpen(project)}
        aria-label={`View details for ${project.title}`}
      >
        <ProjectVisual id={project.id} title={project.title} />
      </button>
      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
        </div>
        <h3>
          <button type="button" onClick={() => onOpen(project)}>
            {project.title}
          </button>
        </h3>
        <p>{project.summary}</p>
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-actions">
          <button type="button" onClick={() => onOpen(project)}>
            Details
          </button>
          <a href={project.url} target="_blank" rel="noreferrer">
            Live Demo
            <HiArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
