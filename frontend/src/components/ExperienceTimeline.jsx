import React from 'react';
import { motion } from 'framer-motion';
import './ExperienceTimeline.css';

const fallbackExperiences = [
  {
    id: 'journey-1',
    start_date: '2023',
    end_date: '2024',
    is_current: false,
    position: 'Frontend Developer',
    company: 'Traxim Technologies Company',
    location: 'Lahore, Pakistan',
    description: 'Created responsive website layouts using HTML, CSS, Bootstrap, JavaScript, and React with clean sections, reusable components, and user-friendly page structure.',
  },
  {
    id: 'journey-2',
    start_date: '2024',
    end_date: '2025',
    is_current: false,
    position: 'Full-Stack Website Development',
    company: 'Traxim Technologies Company',
    location: 'Lahore, Pakistan',
    stack: 'React & Django',
    description: 'Built complete websites with frontend pages, backend APIs, forms, database handling, and smooth content flow.',
  },
  {
    id: 'journey-3',
    start_date: '2025',
    end_date: '2026',
    is_current: false,
    position: 'WordPress & Ecommerce Developer',
    company: 'MavenUp Creatives Pvt Ltd',
    location: 'Lahore, Pakistan',
    stack: ['WordPress, Shopify', 'Wix & Webflow'],
    description: 'Developed professional business websites, ecommerce stores, landing pages, and CMS-based pages with responsive layouts and clean user experience.',
  },
  {
    id: 'journey-4',
    start_date: '2024',
    end_date: null,
    is_current: true,
    position: 'Modern Portfolio Websites',
    company: 'Current Website Work',
    description: 'Designing polished portfolio and business websites with animations, clear UI, fast loading, and responsive design.',
  },
];

const ExperienceTimeline = ({ experiences }) => {
  const timelineItems = experiences.length ? experiences : fallbackExperiences;

  return (
    <div className="timeline-container">
      {timelineItems.map((exp, index) => (
        <motion.div
          key={exp.id}
          className={`timeline-item ${index % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right'}`}
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="timeline-rail-dot" />
          <div className="timeline-content">
            <div className="timeline-browser-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="timeline-topline">
              <span className="timeline-step">0{index + 1}</span>
              <span className="timeline-date">
                {exp.start_date} - {exp.is_current ? 'Present' : exp.end_date}
              </span>
            </div>
            <h3>{exp.position}</h3>
            <div className="timeline-company-row">
              <h4>{exp.company}</h4>
              {exp.location ? <span>{exp.location}</span> : null}
            </div>
            {exp.stack ? (
              <span className="timeline-stack">
                {Array.isArray(exp.stack)
                  ? exp.stack.map((line) => <span key={line}>{line}</span>)
                  : exp.stack}
              </span>
            ) : null}
            <p>{exp.description}</p>
          </div>
        </motion.div>
      ))}
      <motion.div
        className="timeline-end"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <strong>Present</strong>
        <span>Available for Projects</span>
      </motion.div>
    </div>
  );
};

export default ExperienceTimeline;
