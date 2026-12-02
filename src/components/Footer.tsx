import { navItems, profile } from '../data/site';

export function Footer() {
  const year = new Date().getFullYear();

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-role">{profile.role}</p>
          <p className="footer-close">Designed with purpose. Developed with precision.</p>
        </div>
        <nav aria-label="Footer">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                go(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
        </div>
      </div>
      <div className="container footer-bar">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
