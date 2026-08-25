import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Heart, Mail, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToHero = (delay = 0) => {
    window.setTimeout(() => {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, delay);
  };

  const handleBrandClick = (event) => {
    event.preventDefault();

    if (location.pathname !== '/') {
      navigate('/');
      scrollToHero(80);
      return;
    }

    scrollToHero();
  };

  const handleBackToTop = () => {
    if (location.pathname !== '/') {
      navigate('/');
      scrollToHero(80);
      return;
    }

    scrollToHero();
  };

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      viewport={{ once: true }}
    >
      <div className="container footer-shell">
        <div className="footer-topline">
          <Link to="/#hero" className="footer-logo" onClick={handleBrandClick}>
            <span className="footer-logo-mark" aria-hidden="true">
              <span className="footer-logo-initials">MI</span>
            </span>
            <span className="footer-logo-text">Muhammad Imran</span>
          </Link>

          <button className="footer-top-button" type="button" onClick={handleBackToTop} aria-label="Back to top">
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="footer-main">
          <div className="footer-intro">
            <h2>Building polished web experiences with clean, practical code.</h2>
            <p>
              Responsive interfaces, API-backed products, dashboards, and portfolio sites designed for real users.
            </p>
            <Link to="/contact" className="footer-cta">
              <Send size={17} aria-hidden="true" />
              <span>Start a project</span>
            </Link>
          </div>

          <div className="footer-link-grid">
            <div className="footer-column">
              <h3>Explore</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-column footer-contact">
              <h3>Contact</h3>
              <ul>
                <li>
                  <Mail size={16} aria-hidden="true" />
                  <a href="mailto:y760240@gmail.com">y760240@gmail.com</a>
                </li>
                <li>
                  <MapPin size={16} aria-hidden="true" />
                  <span>Available remotely</span>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Connect</h3>
              <div className="social-icons">
                <a href="https://github.com/imran-codes833" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FaGithub size={20} aria-hidden="true" />
                </a>
                <a href="https://www.linkedin.com/in/muhammad-imran-manzoor-ahmad-030b52242/?locale=en" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin size={20} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>&copy; {currentYear} Imran Portfolio. All rights reserved.</p>
          <p className="made-with">
            Made with <Heart size={14} className="heart-icon" aria-hidden="true" /> using Django & React
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
