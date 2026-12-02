import { services } from '../data/site';
import { Reveal } from './Reveal';

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Services</p>
          <h2>Ways I can help.</h2>
        </Reveal>
        <div className="service-list">
          {services.map((service, index) => (
            <Reveal key={service.title}>
              <article className="service-row">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
