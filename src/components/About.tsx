import { aboutLead, aboutParagraphs, approach } from '../data/site';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container about-layout">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2>A developer who ships the whole product.</h2>
        </Reveal>
        <div>
          <Reveal delay={0.05}>
            <p className="lede">{aboutLead}</p>
          </Reveal>
          {aboutParagraphs.map((paragraph, index) => (
            <Reveal key={paragraph} delay={0.08 + index * 0.04}>
              <p className="prose">{paragraph}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <h3 className="subhead">How I work</h3>
            <ul className="approach">
              {approach.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
