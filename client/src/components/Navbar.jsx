import React, { useState, useEffect } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';

const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['services', 'Services'],
  ['skills', 'Skills'],
  ['projects', 'Portfolio'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
];

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let currentActive = 'home'; // fallback

      LINKS.forEach(([section]) => {
        const element = document.getElementById(section);
        if (element) {
          const top = window.scrollY;
          const offset = element.offsetTop - 200; // Account for navbar height
          const height = element.offsetHeight;

          if (top >= offset && top < offset + height) {
            currentActive = section;
          }
        }
      });

      setActiveLink(currentActive);
    };

    // Attach scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on load
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu on Escape or when the screen grows past the mobile breakpoint
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`header${menuOpen ? ' menu-open' : ''}`}>
      <a href="/#home" className="logo" onClick={close}>Umar.</a>

      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen((o) => !o)}
      >
        {menuOpen ? <FaXmark /> : <FaBars />}
      </button>

      <nav className={`navbar${menuOpen ? ' open' : ''}`} id="site-nav">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`/#${id}`} className={activeLink === id ? 'active' : ''} onClick={close}>
            {label}
          </a>
        ))}
        <a href="/Finalassociate.pdf" target="_blank" rel="noreferrer" className="navbar-cv-btn" onClick={close}>View CV</a>
      </nav>

      {menuOpen && <div className="menu-backdrop" onClick={close} aria-hidden="true" />}
    </header>
  );
};

export default Navbar;
