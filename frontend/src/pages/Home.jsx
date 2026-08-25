import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Mail, MessageSquare, PenTool, Rocket, Search, Send } from 'lucide-react';
import { fetchProjects, fetchSkills, fetchExperience, fetchProfile, sendContact } from '../api/api';
import ProjectCard from '../components/ProjectCard';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ParticleSphere from '../components/ParticleSphere';
import heroImage from '../assets/hero.png';
import { 
  SiDjango, 
  SiReact, 
  SiPython, 
  SiFlutter,
  SiGithub,
  SiWhatsapp,
  SiWordpress,
  SiShopify,
  SiWix,
  SiSquarespace,
  SiWebflow,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiJavascript,
  SiFigma
} from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { FiArrowRight, FiBriefcase, FiClock, FiCode, FiInfo, FiMail, FiMapPin, FiZap } from 'react-icons/fi';
import './Home.css';

const fallbackExpertise = [
  {
    title: 'Full Stack Development',
    role: 'Web Applications',
    icon: SiDjango,
    description: 'Building scalable web applications using Python, Django, JavaScript, HTML, CSS, and Bootstrap with clean architecture and maintainable code.',
  },
  {
    title: 'Mobile App Development',
    role: 'Cross-Platform Apps',
    icon: SiFlutter,
    description: 'Developing cross-platform mobile applications using Flutter and React Native with modern UI/UX and high performance.',
  },
  {
    title: 'API Development & Integration',
    role: 'REST APIs',
    icon: FiCode,
    description: 'Designing and integrating secure REST APIs for seamless communication between frontend and backend systems.',
  },
  {
    title: 'E-commerce Development',
    role: 'Online Stores',
    icon: SiShopify,
    description: 'Creating complete eCommerce solutions using WordPress, Shopify, WooCommerce, and custom technologies.',
  },
  {
    title: 'UI/UX & Responsive Design',
    role: 'Responsive Interfaces',
    icon: SiReact,
    description: 'Designing responsive and user-friendly interfaces that deliver consistent experiences across all devices.',
  },
  {
    title: 'Figma',
    role: 'UI/UX Design',
    icon: SiFigma,
    description: 'I can work accurately from Figma designs because I already have hands-on experience with Figma-related projects.',
  },
  {
    title: 'CMS & Website Development',
    role: 'Professional Websites',
    icon: SiWordpress,
    description: 'Building professional websites using WordPress, Wix, Squarespace, and Webflow.',
  },
  {
    title: 'Performance Optimization',
    role: 'Speed & Scalability',
    icon: FiZap,
    description: 'Optimizing applications for speed, scalability, and improved user experience.',
  },
];

const fallbackProjects = [
  {
    id: 'project-1',
    title: 'Portfolio Platform',
    description: 'A personal portfolio built with React, motion-driven UI, and a Django backend for dynamic content sections.',
    technology_used: 'React, Vite, Django, Framer Motion',
    github_link: 'https://github.com/imran-codes833',
    live_link: 'https://example.com/',
    case_study_link: 'https://example.com/',
    image: '',
  },
  {
    id: 'project-2',
    title: 'Business Dashboard UI',
    description: 'A dashboard concept focused on clear metrics, reusable cards, and responsive layouts for admin workflows.',
    technology_used: 'React, CSS, REST API, Charts',
    github_link: 'https://github.com/imran-codes833',
    live_link: '',
    case_study_link: 'https://example.com/',
    image: '',
  },
  {
    id: 'project-3',
    title: 'Python Developer',
    description: 'Python-focused work for backend logic, data processing, scripting, and clean server-side development.',
    technology_used: 'Python, Django, APIs, Backend',
    github_link: 'https://github.com/imran-codes833',
    live_link: '',
    case_study_link: '',
    image: '',
  },
  {
    id: 'project-4',
    title: 'Full-Stack Service App',
    description: 'A service-based application with structured APIs, contact flows, and a frontend optimized for conversion and clarity.',
    technology_used: 'Django, SQLite, React, Axios',
    github_link: 'https://github.com/imran-codes833',
    live_link: 'https://example.com/',
    case_study_link: '',
    image: '',
  },
  {
    id: 'project-5',
    title: 'E-Commerce Frontend',
    description: 'A storefront interface with product browsing, responsive layouts, and conversion-focused UI sections for modern retail experiences.',
    technology_used: 'React, CSS, API Integration, Routing',
    github_link: 'https://github.com/imran-codes833',
    live_link: 'https://example.com/',
    case_study_link: '',
    image: '',
  },
  {
    id: 'project-6',
    title: 'Booking Platform',
    description: 'A scheduling and booking workflow designed around smooth form handling, availability management, and simple user journeys.',
    technology_used: 'Django, Forms, SQLite, JavaScript',
    github_link: 'https://github.com/imran-codes833',
    live_link: '',
    case_study_link: 'https://example.com/',
    image: '',
  },
  {
    id: 'project-7',
    title: 'Analytics Admin Panel',
    description: 'An admin panel concept with metric cards, data views, and reusable components built for clarity and operational speed.',
    technology_used: 'React, Charts, REST API, Dashboard UI',
    github_link: 'https://github.com/imran-codes833',
    live_link: 'https://example.com/',
    case_study_link: 'https://example.com/',
    image: '',
  },
];

const websiteSkills = [
  {
    title: 'Frontend',
    icon: SiReact,
    items: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React'],
  },
  {
    title: 'Backend',
    icon: SiDjango,
    items: ['Python', 'Django', 'REST APIs', 'SQLite', 'API Integration'],
  },
  {
    title: 'CMS & Ecommerce',
    icon: SiWordpress,
    items: ['WordPress', 'Shopify', 'Wix', 'Squarespace', 'Webflow'],
  },
  {
    title: 'Mobile Apps',
    icon: SiFlutter,
    items: ['Flutter', 'React Native', 'Android Apps', 'Responsive UI'],
  },
  {
    title: 'UI/UX Design',
    icon: SiFigma,
    items: ['Figma', 'Wireframes', 'Prototypes', 'Design to Code'],
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    icon: Search,
    description: 'Understand your goals, audience, and requirements. Define scope, tech stack, and timeline before writing a single line of code.',
  },
  {
    number: '02',
    title: 'Design',
    icon: PenTool,
    description: 'Structure the layout, content hierarchy, and visual system. Every decision is made with your users and your brand in mind.',
  },
  {
    number: '03',
    title: 'Development',
    icon: Code2,
    description: 'Clean, responsive frontend built with React, WordPress, Shopify, or Wix depending on what your project actually needs.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    icon: Rocket,
    description: 'Performance review, cross-device testing, and confident handoff. Your site goes live polished and ready for real use.',
  },
];

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [profile, setProfile] = useState(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactStatus, setContactStatus] = useState({ message: '', type: '' });
  const [contactLoading, setContactLoading] = useState(false);
  const projectItems = projects.length ? projects : fallbackProjects;
  const featuredProjects = projectItems.slice(0, 4);
  const moreProjects = projectItems.slice(4);
  const expertiseItems = skills.length
    ? skills.map((skill) => ({
        id: skill.id,
        title: skill.name,
        image: skill.image,
      }))
    : fallbackExpertise.map((item) => ({
        ...item,
        id: item.title,
      }));

  useEffect(() => {
    fetchProjects()
      .then((res) => setProjects(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error(err));
    fetchSkills()
      .then((res) => setSkills(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error(err));
    fetchExperience()
      .then((res) => setExperiences(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error(err));
    fetchProfile()
      .then((res) => setProfile(res.data && !Array.isArray(res.data) ? res.data : null))
      .catch((err) => console.error(err));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm((current) => ({ ...current, [name]: value }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactLoading(true);
    setContactStatus({ message: '', type: '' });

    sendContact(contactForm)
      .then((response) => {
        if (response.data?.email_sent === false) {
          setContactStatus({
            message: response.data.email_message || 'Message saved, but email delivery is not configured.',
            type: 'warning',
          });
        } else {
          setContactStatus({
            message: 'Message sent successfully! I will get back to you soon.',
            type: 'success',
          });
        }
        setContactForm({ name: '', email: '', subject: '', message: '' });
      })
      .catch(() => setContactStatus({
        message: 'Error sending message. Please try again.',
        type: 'error',
      }))
      .finally(() => setContactLoading(false));
  };

  return (
    <div className="home-page">
      <section id="hero" className="hero">
        <div className="hero-content">
          <div className="hero-copy">
            <span className="hero-eyebrow"><span aria-hidden="true">👋</span><span>Hello, I'm</span></span>
            <div className="availability-badge">Available for selected freelance and remote work</div>
            <h1 className="hero-title">
              <span>Muhammad</span>
              <span className="highlight hero-animated-text">Imran</span>
            </h1>
            <p className="hero-role">Full Stack Developer | Python | Django | React | HTML | CSS | JavaScript | Flutter | React Native | Android (Java) | WordPress | Shopify | Wix | Squarespace | Webflow</p>
            <p className="hero-subtitle" aria-label="I build web and mobile apps with Python, Django, React, Flutter, and React Native. I create modern sites with WordPress, Shopify, Wix, Squarespace, and Webflow. Clean design, performance, and user experience guide every build.">
              <span className="hero-subtitle-line">I build web and mobile apps with Python, Django, React, Flutter, and React Native.</span>
              <span className="hero-subtitle-line">I create modern sites with WordPress, Shopify, Wix, Squarespace, and Webflow.</span>
              <span className="hero-subtitle-line">Clean design, performance, and user experience guide every build.</span>
            </p>
            <motion.div 
              className="hero-btns"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Link to="/projects" className="btn primary">View Projects <FiArrowRight /></Link>
              <Link to="/contact" className="btn secondary">Contact Me <FiInfo /></Link>
            </motion.div>
            <div className="hero-socials" aria-label="Social links">
              <a href="https://github.com/imran-codes833" target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub /></a>
              <a href="https://www.linkedin.com/in/muhammad-imran-manzoor-ahmad-030b52242/?locale=en" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href="mailto:y760240@gmail.com" aria-label="Email y760240@gmail.com"><FiMail /></a>
              <a href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp"><SiWhatsapp /></a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-orbit">
              <div className="hero-photo-wrap">
                <ParticleSphere />
              </div>
              <div className="hero-icons-track">
                <span className="tech-badge tech-badge-python" data-tooltip="Python" tabIndex="0"><SiPython /></span>
                <span className="tech-badge tech-badge-django" data-tooltip="Django" tabIndex="0"><SiDjango /></span>
                <span className="tech-badge tech-badge-react" data-tooltip="React" tabIndex="0"><SiReact /></span>
                <span className="tech-badge tech-badge-code" data-tooltip="Full Stack" tabIndex="0"><FiCode /></span>
                <span className="tech-badge tech-badge-flutter" data-tooltip="Flutter" tabIndex="0"><SiFlutter /></span>
                <span className="tech-badge tech-badge-html" data-tooltip="HTML5" tabIndex="0"><SiHtml5 /></span>
                <span className="tech-badge tech-badge-css" data-tooltip="CSS3" tabIndex="0"><SiCss /></span>
                <span className="tech-badge tech-badge-javascript" data-tooltip="JavaScript" tabIndex="0"><SiJavascript /></span>
                <span className="tech-badge tech-badge-bootstrap" data-tooltip="Bootstrap" tabIndex="0"><SiBootstrap /></span>
                <span className="tech-badge tech-badge-figma" data-tooltip="Figma" tabIndex="0"><SiFigma /></span>
                <span className="tech-badge tech-badge-wordpress" data-tooltip="WordPress" tabIndex="0"><SiWordpress /></span>
                <span className="tech-badge tech-badge-shopify" data-tooltip="Shopify" tabIndex="0"><SiShopify /></span>
                <span className="tech-badge tech-badge-wix" data-tooltip="Wix" tabIndex="0"><SiWix /></span>
                <span className="tech-badge tech-badge-squarespace" data-tooltip="Squarespace" tabIndex="0"><SiSquarespace /></span>
                <span className="tech-badge tech-badge-webflow" data-tooltip="Webflow" tabIndex="0"><SiWebflow /></span>
              </div>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <FiBriefcase />
                <span>Projects</span>
                <strong>100+</strong>
              </div>
              <div className="hero-stat">
                <FiClock />
                <span>Experience</span>
                <strong>3+ Years</strong>
              </div>
              <div className="hero-stat">
                <FiMapPin />
                <span>Location</span>
                <strong>Lahore, Pakistan</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container home-content">
        <section id="about" className="about-section">
          <div className="about-intro">
            <motion.span
              className="section-kicker"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              About
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Building modern websites and apps that deliver performance, trust, and seamless user experiences.
            </motion.h2>
            <motion.div 
              className="about-actions"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link to="/projects" className="btn primary">
                View Projects <FiArrowRight />
              </Link>
              <Link to="/contact" className="btn secondary">
                Contact Me <FiInfo />
              </Link>
            </motion.div>
          </div>
          <div className="about-copy">
            <p>
              I'm a Full Stack Developer specializing in Python, Django, Flutter, React Native, WordPress, Wix, Squarespace, Webflow, HTML, CSS, Bootstrap, and JavaScript. I focus on creating responsive websites and scalable applications that combine clean design with powerful functionality.
            </p>
            <p>
              My work blends modern UI/UX with reliable development practices to build business websites, mobile apps, eCommerce platforms, and custom web solutions that are fast, secure, and user-friendly.
            </p>
            <p>
              I care about writing maintainable code, creating smooth digital experiences, and delivering solutions that help businesses grow with confidence.
            </p>
            <div className="about-highlights" aria-label="About highlights">
              <span><CheckCircle2 aria-hidden="true" /> Responsive builds</span>
              <span><CheckCircle2 aria-hidden="true" /> Clean full-stack code</span>
              <span><CheckCircle2 aria-hidden="true" /> CMS and ecommerce</span>
            </div>
          </div>
        </section>

        <section id="skills" className="skills-section">
          <motion.h2 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }}
          >
            My Expertise
          </motion.h2>
          <p className="skills-intro">
            Crafting modern, responsive, and user-friendly web and mobile experiences.
          </p>
          <motion.div 
            className="skills-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {expertiseItems.map((item) => (
              <motion.div
                key={item.id}
                className="skill-item"
                variants={itemVariants}
              >
                <div className="skill-card-face skill-card-face-primary">
                  <div className="skill-card-primary-content">
                    {item.icon ? (
                      <item.icon className="skill-icon skill-service-icon" aria-hidden="true" />
                    ) : (
                      <img src={item.image || heroImage} alt={item.title} className="skill-icon" />
                    )}
                    <span className="skill-name">{item.title}</span>
                    <span className="skill-role">{item.role || 'Development Service'}</span>
                  </div>
                </div>
                <div className="skill-card-face skill-card-face-secondary">
                  <div className="skill-copy">
                    <span className="skill-description">
                      {item.description || 'Focused capability for building polished, reliable portfolio experiences.'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="technical-skills-section">
          <div className="technical-skills-header">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Skills
            </motion.h2>
            <p className="technical-skills-intro">
              Technologies and tools I use to build responsive websites, mobile apps, CMS platforms, and full-stack products.
            </p>
          </div>
          <div className="technical-skills-grid">
            {websiteSkills.map((group) => (
              <motion.div
                key={group.title}
                className="technical-skill-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="technical-skill-heading">
                  <group.icon aria-hidden="true" />
                  <div>
                    <span>{group.items.length} Skills</span>
                    <h3>{group.title}</h3>
                  </div>
                </div>
                <div className="technical-skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="education" className="experience-section">
          <div className="technical-skills-header">
            <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              My Journey
            </motion.h2>
            <p className="journey-intro">
              A quick timeline of how I moved from interface work into full-stack product building and portfolio-driven experiences.
            </p>
          </div>
          <ExperienceTimeline experiences={experiences} />
        </section>

        <section id="projects" className="projects-section">
          <div className="technical-skills-header">
            <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              Featured Projects
            </motion.h2>
            <p className="projects-intro">
              Selected work across frontend interfaces, backend systems, and portfolio-focused product builds.
            </p>
          </div>
          <div className="projects-grid">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
          <motion.div 
            className="view-all-container"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/projects" className="btn secondary">View All Projects</Link>
          </motion.div>
        </section>

        <section className="process-section">
          <div className="process-header">
            <div>
              <motion.span
                className="section-kicker"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                How I Work
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                From brief to launch - a clear <span>4-step process.</span>
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Whether it's a React app, WordPress build, Shopify store, or Wix site, every project follows the same disciplined process from day one to delivery.
            </motion.p>
          </div>

          <div className="process-divider" aria-hidden="true" />

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.number}
                className="process-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div className="process-card-front">
                  <step.icon className="process-icon" aria-hidden="true" />
                  <h3>{step.title}</h3>
                </div>
                <div className="process-card-detail">
                  <CheckCircle2 aria-hidden="true" />
                  <p>{step.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="home-contact-section">
          <div className="home-contact-header">
            <div>
              <motion.span
                className="section-kicker"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Contact
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Have a project in mind? Let's talk.
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Send a short message about your website, app, CMS, or eCommerce idea and I will reply with the next practical steps.
            </motion.p>
          </div>

          <div className="home-contact-grid">
            <motion.div
              className="home-contact-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="home-contact-method">
                <Mail aria-hidden="true" />
                <div>
                  <span>Email</span>
                  <a href="mailto:y760240@gmail.com">y760240@gmail.com</a>
                </div>
              </div>
              <div className="home-contact-method">
                <MessageSquare aria-hidden="true" />
                <div>
                  <span>Response</span>
                  <strong>Usually within 24 hours</strong>
                </div>
              </div>
            </motion.div>

            <motion.form
              className="home-contact-form"
              onSubmit={handleContactSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {contactStatus.message && (
                <div className={`home-contact-status ${contactStatus.type}`}>
                  {contactStatus.message}
                </div>
              )}
              <div className="home-contact-fields">
                <label>
                  <span>Name</span>
                  <input name="name" type="text" placeholder="Your name" value={contactForm.name} onChange={handleContactChange} required />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" placeholder="Your email" value={contactForm.email} onChange={handleContactChange} required />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input name="subject" type="text" placeholder="What is this about?" value={contactForm.subject} onChange={handleContactChange} required />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5" placeholder="Tell me what you want to build..." value={contactForm.message} onChange={handleContactChange} required />
              </label>
              <button type="submit" className="home-contact-submit" disabled={contactLoading}>
                {contactLoading ? 'Sending...' : 'Send Message'}
                <Send aria-hidden="true" />
              </button>
            </motion.form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
