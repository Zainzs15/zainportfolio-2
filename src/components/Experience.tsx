import { capabilities, clientExamples, experienceIntro } from '../data/site';
import { Reveal } from './Reveal';

export function Experience() {
  const openProject = (id: string) => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('open-project', { detail: id }));
  };

  return (
    <section id="experience" className="section section--band">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Client work</p>
          <h2>Building digital experiences for real businesses.</h2>
        </Reveal>
        <div className="experience-copy">
          {experienceIntro.map((paragraph) => (
            <Reveal key={paragraph}>
              <p className="prose">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="subhead">How a project is handled</h3>
          <ul className="capability-list">
            {capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <h3 className="subhead">Selected client work</h3>
          <div className="client-list">
            {clientExamples.map((item) => (
              <button key={item.id} type="button" onClick={() => openProject(item.id)}>
                <strong>{item.title}</strong>
                <span>{item.note}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
