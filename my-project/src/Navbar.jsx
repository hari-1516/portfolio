import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <span className="nav-logo">HS.</span>
        <ul className="nav-links">
          {links.map(l => (
            <li key={l}><a href={`#${l.toLowerCase()}`} onClick={e => { e.preventDefault(); scrollTo(l); }}>{l}</a></li>
          ))}
        </ul>
        <div className="nav-cta">
          <a href="mailto:harishsiddaraju.2005@gmail.com" className="btn btn-primary">Hire Me</a>
        </div>
        <button className="hamburger" aria-label="menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
