import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { fetchProjects } from '../api/api';
import './Projects.css';

const fallbackProjects = [
  {
    id: 'repo-1',
    title: 'Carlay Car Rental',
    description: 'A car rental website focused on vehicle browsing, booking flow, and clear service presentation.',
    technology_used: 'Website, Booking, Car Rental',
    github_link: 'https://github.com/imran-codes833/imran-codes833',
    live_link: 'https://carlaycarrental.com/',
    image: '',
  },
  {
    id: 'repo-2',
    title: 'Plaintiff-Wealth',
    description: 'A public web project focused on structured pages, clean layout, and responsive presentation.',
    technology_used: 'Website, Frontend, Responsive UI',
    github_link: 'https://github.com/imran-codes833/Plaintiff-Wealth',
    live_link: 'https://plaintiffwealth.com',
    image: '',
  },
  {
    id: 'repo-3',
    title: 'Mavenup-Creatives',
    description: 'A creative business website project with polished sections and brand-focused page structure.',
    technology_used: 'Website, Creative UI, CSS',
    github_link: 'https://github.com/imran-codes833/Mavenup-Creatives',
    live_link: 'https://www.mavenup.com/',
    image: '',
  },
  {
    id: 'repo-4',
    title: 'moldenhauer',
    description: 'A public frontend project built around reusable page sections and responsive content flow.',
    technology_used: 'Frontend, HTML, CSS',
    github_link: 'https://github.com/imran-codes833/moldenhauer',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-5',
    title: 'Adaptive-choice',
    description: 'A web project for adaptive layouts, clear interface sections, and practical frontend structure.',
    technology_used: 'Frontend, JavaScript, Responsive UI',
    github_link: 'https://github.com/imran-codes833/Adaptive-choice',
    live_link: 'https://adaptive-choice.ae/',
    image: '',
  },
  {
    id: 'repo-6',
    title: 'Integrity',
    description: 'A public website project with a professional layout, content sections, and clean styling.',
    technology_used: 'Website, Frontend, UI Design',
    github_link: 'https://github.com/imran-codes833/Integrity',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-7',
    title: 'Lura',
    description: 'A frontend repository focused on visual structure, responsive pages, and organized styling.',
    technology_used: 'Frontend, HTML, CSS',
    github_link: 'https://github.com/imran-codes833/Lura',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-8',
    title: 'Britwrap',
    description: 'A public website project with business-focused sections and responsive interface design.',
    technology_used: 'Website, CSS, Responsive UI',
    github_link: 'https://github.com/imran-codes833/Britwrap',
    live_link: 'https://www.britwrap.com',
    image: '',
  },
  {
    id: 'repo-9',
    title: 'AI-Clinic',
    description: 'A clinic-themed project exploring healthcare UI, AI-oriented features, and web app structure.',
    technology_used: 'AI, Healthcare, Web App',
    github_link: 'https://github.com/imran-codes833/AI-Clinic',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-10',
    title: 'appilocs.net',
    description: 'A WordPress project repository for a business website with CMS-based page management.',
    technology_used: 'WordPress, CMS, Website',
    github_link: 'https://github.com/imran-codes833/appilocs.net',
    live_link: 'https://appilocs.net',
    image: '',
  },
  {
    id: 'repo-11',
    title: 'flutterpythoncode',
    description: 'A development repository combining Flutter and Python practice code for app workflows.',
    technology_used: 'Flutter, Python, Mobile',
    github_link: 'https://github.com/imran-codes833/flutterpythoncode',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-12',
    title: 'test',
    description: 'A test repository used for experiments, setup practice, and GitHub workflow checks.',
    technology_used: 'Practice, GitHub, Testing',
    github_link: 'https://github.com/imran-codes833/test',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-13',
    title: 'Flutter-projects',
    description: 'A collection of Flutter project work focused on mobile app UI and cross-platform development.',
    technology_used: 'Flutter, Dart, Mobile Apps',
    github_link: 'https://github.com/imran-codes833/Flutter-projects',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-14',
    title: 'Django_signals',
    description: 'A Django project demonstrating signal usage with Python, Django, HTML, and CSS.',
    technology_used: 'Python, Django, Signals, HTML, CSS',
    github_link: 'https://github.com/imran-codes833/Django_signals',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-15',
    title: 'Image Steganography Project Python',
    description: 'A Python image steganography project for hiding and extracting messages inside image files.',
    technology_used: 'Python, Image Processing, Security',
    github_link: 'https://github.com/imran-codes833/Image_Steganography_Project_Python',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-16',
    title: 'Image steganography project',
    description: 'A public steganography project focused on image-based message encoding and decoding.',
    technology_used: 'Python, Steganography, Images',
    github_link: 'https://github.com/imran-codes833/Image_steganography_project',
    live_link: '',
    image: '',
  },
  {
    id: 'repo-17',
    title: 'Whatsapp_UI',
    description: 'A WhatsApp-style interface project for practicing mobile UI layout and component styling.',
    technology_used: 'Flutter, Mobile UI, Chat App',
    github_link: 'https://github.com/imran-codes833/Whatsapp_UI',
    live_link: '',
    image: '',
  },
];

const getTechList = (project) => (
  (project.technology_used || '')
    .split(',')
    .map((tech) => tech.trim())
    .filter(Boolean)
);

const getProjectLinks = (project) => [
  project.live_link ? { href: project.live_link, label: 'Live', icon: ExternalLink, variant: 'primary' } : null,
  project.github_link ? { href: project.github_link, label: 'GitHub', icon: FaGithub, variant: 'secondary' } : null,
].filter(Boolean);

const INITIAL_VISIBLE_PROJECTS = 9;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [visibleProjectCount, setVisibleProjectCount] = useState(INITIAL_VISIBLE_PROJECTS);
  const displayProjects = projects.length ? projects : fallbackProjects;
  const visibleProjects = displayProjects.slice(0, visibleProjectCount);
  const hasMoreProjects = visibleProjectCount < displayProjects.length;

  useEffect(() => {
    fetchProjects()
      .then((res) => setProjects(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error(err));

    window.scrollTo(0, 0);
  }, []);

  const handleShowMoreProjects = () => {
    setVisibleProjectCount(displayProjects.length);
  };

  const projectMetrics = [
    { value: `${displayProjects.length}+`, label: 'Selected Projects' },
    { value: 'React', label: 'Frontend Focus' },
    { value: 'Django', label: 'Backend Stack' },
  ];

  return (
    <main className="projects-page">
      <section className="projects-hero" aria-labelledby="projects-heading">
        <div className="container projects-hero-shell">
          <div className="projects-hero-copy">
            <motion.span
              className="projects-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              Selected Work
            </motion.span>
            <motion.h1
              id="projects-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              Projects built with clean UI and reliable code.
            </motion.h1>
            <motion.p
              className="projects-hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              Frontend interfaces, backend systems, and full-stack product builds organized for quick review.
            </motion.p>
          </div>

          <motion.div
            className="projects-metrics"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            aria-label="Project summary"
          >
            {projectMetrics.map((metric) => (
              <div className="projects-metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="projects-showcase" aria-label="Project list">
        <div className="container">
          <div className="projects-full-grid">
            {visibleProjects.map((project, index) => {
              const techList = getTechList(project);
              const projectLinks = getProjectLinks(project);
              const mediaStyle = project.image ? { backgroundImage: `url(${project.image})` } : undefined;

              return (
                <motion.article
                  key={project.id}
                  className="projects-showcase-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
                  viewport={{ once: true, margin: '-80px' }}
                >
                  <div className={`projects-card-media${project.image ? ' has-image' : ''}`} style={mediaStyle}>
                    <span className="projects-card-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="projects-card-type">
                      <Code2 aria-hidden="true" />
                      {techList[0] || 'Project'}
                    </span>
                  </div>

                  <div className="projects-card-body">
                    <div className="projects-card-heading">
                      <span>Case {String(index + 1).padStart(2, '0')}</span>
                      <h2>{project.title}</h2>
                    </div>

                    <p className="projects-card-description">{project.description}</p>

                    {techList.length > 0 && (
                      <div className="projects-card-tech" aria-label={`${project.title} technologies`}>
                        {techList.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    )}

                    <div className={`projects-card-links${project.live_link ? ' has-live-link' : ''}`}>
                      {projectLinks.length > 0 ? (
                        projectLinks.map((link) => (
                          <a
                            key={link.label}
                            className={`projects-card-link ${link.variant}`}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.label}
                            <link.icon aria-hidden="true" />
                          </a>
                        ))
                      ) : (
                        <span className="projects-card-status">Links can be added here</span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {hasMoreProjects && (
            <motion.div
              className="projects-more-actions"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <button type="button" className="projects-more-button" onClick={handleShowMoreProjects}>
                More Projects
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Projects;