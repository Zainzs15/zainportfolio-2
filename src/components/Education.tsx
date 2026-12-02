import { education } from '../data/site';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section id="education" className="section section--band">
      <div className="container education-layout">
        <Reveal>
          <p className="eyebrow">Education</p>
          <h2>Learning that supports the work.</h2>
          <p className="section-intro">
            Ongoing HSC-1 at The Smart College, a MERN development course at HNS completed last
            year, and a completed matriculation with a science background.
          </p>
        </Reveal>
        <ol className="timeline">
          {education.map((item) => (
            <Reveal key={item.title}>
              <li>
                <p className="timeline-meta">{item.meta}</p>
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                {item.points.map((point) => (
                  <p key={point}>{point}</p>
                ))}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
