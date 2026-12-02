import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { HiArrowUpRight, HiXMark } from 'react-icons/hi2';
import type { ProjectItem } from '../data/projects';

type Props = {
  project: ProjectItem | null;
  onClose: () => void;
};

export function ProjectDetails({ project, onClose }: Props) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      returnFocus.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div className="modal-root" role="presentation">
      <button type="button" className="modal-backdrop" aria-label="Close project details" onClick={onClose} />
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="modal-bar">
          <span>{project.category}</span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close">
            <HiXMark />
          </button>
        </div>
        <div className="modal-scroll">
          <h3 id={titleId}>{project.title}</h3>
          <p className="lede">{project.overview}</p>
          <div className="modal-grid">
            <section>
              <h4>Purpose</h4>
              <p>{project.purpose}</p>
            </section>
            <section>
              <h4>My contribution</h4>
              <p>{project.contribution}</p>
            </section>
          </div>
          <section>
            <h4>Key features</h4>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4>Technologies</h4>
            <ul className="tag-list">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </section>
          <a className="btn btn-primary" href={project.url} target="_blank" rel="noreferrer">
            Open live project
            <HiArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
