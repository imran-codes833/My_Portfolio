import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (event, item) => {
    if (!item.to.startsWith('/#')) {
      return;
    }

    event.preventDefault();
    const targetId = item.to.slice(2);

    if (location.pathname !== '/') {
      navigate('/');
    }

    window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" title="Portfolio">
          <span className="navbar-logo" aria-hidden="true">
            <span className="navbar-logo-text">MI</span>
          </span>
          <span className="navbar-name">Muhammad Imran</span>
        </Link>
        <div className="navbar-links">
          {navItems.map((item) => {
            const isActive = item.to === '/'
              ? location.pathname === '/'
              : location.pathname === item.to;

            return (
              <Link
                key={item.label}
                to={item.to}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={(event) => handleNavClick(event, item)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <a className="nav-download" href="/cv.pdf" download="Muhammad-Imran-CV.pdf">
          <span>Download CV</span>
          <Download size={18} strokeWidth={2.2} />
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
