import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile } from '../data/site';

const ease = [0.22, 1, 0.36, 1] as const;

const TITLES = [
  'Frontend Developer',
  'React Developer',
  'MongoDB Developer',
  'Web Developer',
  'MERN Stack Developer',
  'Full-Stack Developer',
  'Professional Web Developer',
] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const item = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
  };

  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden />
      <div className="container">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}
        >
          <motion.div className="hero-top" variants={item}>
            <p className="availability">
              <span />
              {profile.availability}
            </p>
            <div className="hero-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
            </div>
          </motion.div>

          <motion.p className="eyebrow" variants={item}>
            <span>{profile.role}</span>
            <i />
            <span>{profile.positioning}</span>
          </motion.p>

          <motion.div className="hero-name-row" variants={item}>
            <div className="hero-name-copy">
              <h1 className="hero-name">
                <span>Muhammad</span>
                <span>Zain Sohail</span>
              </h1>
              <TypedTitle reduce={Boolean(reduce)} />
            </div>
            <div className="studio-slot">
              <HeroStudio />
            </div>
          </motion.div>

          <motion.div className="hero-bottom" variants={item}>
            <p>
              I design and develop modern web applications and high-quality websites — combining
              clean code, thoughtful design, and functional engineering so an idea becomes a digital
              product that makes an impact.
            </p>
            <div className="hero-cta">
              <button type="button" className="btn btn-primary" onClick={() => go('projects')}>
                View My Work
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => go('contact')}>
                Contact Me
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function TypedTitle({ reduce }: { reduce: boolean }) {
  const [text, setText] = useState(reduce ? TITLES[0] : '');

  useEffect(() => {
    if (reduce) {
      setText(TITLES[0]);
      return;
    }

    let titleIndex = 0;
    let count = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const word = TITLES[titleIndex];
      if (!deleting) {
        count += 1;
        setText(word.slice(0, count));
        if (count === word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1500);
          return;
        }
        timer = window.setTimeout(tick, 72);
        return;
      }

      count -= 1;
      setText(word.slice(0, Math.max(count, 0)));
      if (count <= 0) {
        deleting = false;
        count = 0;
        titleIndex = (titleIndex + 1) % TITLES.length;
        timer = window.setTimeout(tick, 320);
        return;
      }
      timer = window.setTimeout(tick, 38);
    };

    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <p className="hero-roles">
      <span className="sr-only">I am a MERN Stack Developer.</span>
      <span aria-hidden="true">I am a</span>
      <span className="hero-role" aria-hidden="true">
        {TITLES.map((title) => (
          <span key={title} className="hero-role-measure">
            {title}
          </span>
        ))}
        <span className="hero-role-live">
          {text}
          <span className="hero-caret" />
        </span>
      </span>
    </p>
  );
}

function HeroStudio() {
  return (
    <div className="studio" aria-hidden="true">
      <div className="studio-panel">
        <div className="studio-top">
          <span />
          <span />
          <span />
          <small>craft.tsx</small>
        </div>
        <p className="studio-code">
          <em>build</em>(idea)
          <br />
          <i>→</i> interface
          <br />
          <i>→</i> product
        </p>
        <div className="studio-ui">
          <b />
          <b />
          <b />
        </div>
      </div>
      <span className="float-tag float-tag--react">React</span>
      <span className="float-tag float-tag--ui">UI / UX</span>
      <span className="float-tag float-tag--node">Node</span>
    </div>
  );
}
