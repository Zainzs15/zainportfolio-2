import { useEffect, useState } from 'react';
import { HiMoon, HiSun } from 'react-icons/hi2';
import { navItems } from '../data/site';
import { useTheme } from '../context/ThemeContext';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrollShadow } from '../hooks/useScrollShadow';

const SECTION_IDS = navItems.map((item) => item.id);

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const scrolled = useScrollShadow(8);
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, window.scrollY / height) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="container nav-inner">
        <a
          href="#home"
          className="nav-logo"
          onClick={(event) => {
            event.preventDefault();
            go('home');
          }}
        >
          <span>MZS</span>
          Zain Sohail
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : undefined}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={(event) => {
                event.preventDefault();
                go(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <HiSun /> : <HiMoon />}
          </button>
          <button
            type="button"
            className={`nav-burger ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : undefined}
              onClick={(event) => {
                event.preventDefault();
                go(item.id);
              }}
            >
              <em>{String(index + 1).padStart(2, '0')}</em>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
