import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, BrainCircuit, Database, Cloud, Workflow, Blocks, MapPin,
  GraduationCap, BriefcaseBusiness, Sparkles
} from 'lucide-react';

const skills = [
  {
    icon: Code2, title: 'Full-stack development',
    items: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'PHP', 'Laravel', 'Python', 'Node.js', 'FastAPI', 'Django', 'REST APIs', 'Microservices', 'HTML5', 'CSS3']
  },
  {
    icon: BrainCircuit, title: 'Generative AI & LLMs',
    items: ['Generative AI', 'LLMs', 'RAG', 'Agentic AI', 'AI Agents', 'Prompt Engineering', 'Fine-Tuning', 'Semantic Search', 'LangChain', 'LangGraph', 'LlamaIndex', 'Azure OpenAI', 'AWS Bedrock']
  },
  {
    icon: Sparkles, title: 'Machine learning',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Transformers', 'BERT', 'GPT Architectures', 'CNN', 'RNN', 'LSTM', 'Classification', 'Regression', 'Clustering', 'Recommendation Systems', 'Forecasting', 'Anomaly & Fraud Detection']
  },
  {
    icon: Workflow, title: 'MLOps & model operations',
    items: ['Model Deployment', 'ML Pipelines', 'CI/CD', 'Docker', 'Experiment Tracking', 'Model Evaluation', 'Model Monitoring', 'Model Drift Monitoring', 'Production ML Systems']
  },
  {
    icon: Database, title: 'Data engineering',
    items: ['Apache Spark', 'PySpark', 'Hadoop', 'Hive', 'Snowflake', 'Apache Airflow', 'ETL / ELT', 'Data Pipelines', 'Data Modeling', 'Distributed Processing', 'SQL', 'MongoDB']
  },
  {
    icon: Cloud, title: 'Cloud platforms',
    items: ['Azure Machine Learning', 'Azure OpenAI', 'Azure AI Search', 'Azure Data Factory', 'Azure SQL', 'Azure Cosmos DB', 'Amazon SageMaker', 'AWS Bedrock', 'S3', 'Glue', 'Kendra', 'Neptune', 'GCP']
  }
];

const experience = [
  {
    role: 'React Developer',
    company: 'Vesta Housing Inc.',
    dates: 'May 2024 — March 2025',
    location: '',
    summary: 'Developed responsive, dynamic web application interfaces and reusable React components, connecting frontend experiences to backend services through RESTful APIs.',
    points: [
      'Built interactive interfaces using JavaScript (ES6+), React Hooks, and functional components.',
      'Created reusable React components to improve maintainability and development efficiency.',
      'Integrated RESTful APIs to connect frontend applications with backend services.'
    ],
    technologies: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'RESTful APIs']
  },
  {
    role: 'Full-Stack Developer',
    company: 'Roof Ruler Inc.',
    dates: 'September 2019 — October 2023',
    location: 'Calgary, Alberta',
    summary: 'Developed and maintained full-stack web applications with Laravel, including interactive map-based features and geographic data visualizations.',
    points: [
      'Implemented backend functionality, RESTful APIs, and database operations with Laravel.',
      'Built interactive, map-based features and map visualizations using Leaflet.js.',
      'Integrated frontend components with backend services to deliver dynamic, responsive user experiences.',
      'Troubleshot, debugged, and optimized application functionality for reliability and performance.'
    ],
    technologies: ['PHP', 'Laravel', 'JavaScript', 'Leaflet.js', 'HTML', 'CSS', 'SQL']
  }
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

function SectionHeading({ eyebrow, title, detail }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <div className="heading-row">
        <h2>{title}</h2>
        {detail && <p>{detail}</p>}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [['About', '#about'], ['Experience', '#experience'], ['Skills', '#skills'], ['Education', '#education'], ['Contact', '#contact']];

  return (
    <div className="site-shell">
      <header className="header">
        <a className="wordmark" href="#home" onClick={closeMenu}>AG<span>.</span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
            <div className="availability"><span className="status-dot" /> FULL-STACK DEVELOPER</div>
            <p className="hero-kicker">REACT · LARAVEL · AI / MACHINE LEARNING</p>
            <h1>Building digital<br />experiences with<br /><em>purpose.</em></h1>
            <p className="hero-description">I’m Alan Grant — a Full-Stack Developer experienced in building responsive web applications, reusable interfaces, backend services, and data-driven solutions.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#experience">View my experience <ArrowUpRight size={16} /></a>
              <a className="text-link" href="#contact">Get in touch <ArrowDown size={15} /></a>
            </div>
          </motion.div>
          <motion.div className="hero-aside" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .2, duration: .7 }}>
            <div className="portrait-card">
              <div className="portrait-top"><span>DEVELOPER PROFILE / AG</span><Sparkles size={16} /></div>
              <div className="portrait-art portrait-photo-wrap">
                <img className="portrait-photo" src="/alan-grant-profile.webp" alt="Alan Grant, Full-Stack Developer" />
                <span className="portrait-caption portrait-photo-caption">FULL STACK.<br />THOUGHTFUL SOLUTIONS.</span>
              </div>
              <div className="portrait-bottom"><span>ALAN GRANT</span><span>DEVELOPER</span></div>
            </div>
            <div className="hero-note"><span className="note-line" /> Responsive applications.<br />Reliable software solutions.</div>
          </motion.div>
          <div className="hero-index"><span>SCROLL TO EXPLORE</span><span>01 / 05</span></div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-inner">
            <span className="eyebrow">MY APPROACH</span>
            <p>Building responsive applications through <strong>reusable interfaces, dependable backend services,</strong> and <strong>thoughtful engineering.</strong></p>
            <span className="intro-mark">✳</span>
          </div>
        </section>

        <section className="section-wrap content-section about-section" id="about">
          <SectionHeading eyebrow="PROFILE / 01" title={<>Full-stack mindset.<br /><em>Practical execution.</em></>} detail="A developer experienced across frontend interfaces, backend development, APIs, databases, and a broad set of AI and data technologies." />
          <div className="about-grid">
            <div className="about-label"><span className="eyebrow">PROFESSIONAL SUMMARY</span><span className="vertical-rule" /></div>
            <div className="about-body">
              <p className="large-copy">I build responsive web applications and connect the pieces that make them work.</p>
              <p>My experience includes React.js, Laravel, PHP, JavaScript, and RESTful APIs. I create reusable UI components, integrate frontend applications with backend services, and work with databases to support reliable application performance. I’m focused on application optimization, scalable software solutions, and intuitive user experiences.</p>
              <a className="underlined-link" href="mailto:alan.grant199653@gmail.com">Contact Alan <ArrowUpRight size={15} /></a>
            </div>
            <div className="about-stats">
              <div><strong>React</strong><small>FRONTEND DEVELOPMENT</small></div>
              <div><strong>Laravel</strong><small>BACKEND DEVELOPMENT</small></div>
              <div><strong>AI / ML</strong><small>TECHNICAL KNOWLEDGE</small></div>
            </div>
          </div>
        </section>

        <section className="work-section" id="experience">
          <div className="section-wrap content-section">
            <SectionHeading eyebrow="CAREER HISTORY / 02" title={<>Experience that<br /><em>shapes the work.</em></>} detail="Professional roles and responsibilities, presented from the experience in my resume." />
            <div className="resume-experience-list">
              {experience.map((job, index) => (
                <motion.article className="resume-job" key={job.company} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={reveal}>
                  <div className="resume-job-index">0{index + 1}</div>
                  <div className="resume-job-main">
                    <div className="project-meta"><span>{job.dates}</span>{job.location && <span><MapPin size={11} /> {job.location}</span>}</div>
                    <h3>{job.role}</h3>
                    <h4>{job.company}</h4>
                    <p className="job-summary">{job.summary}</p>
                    <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
                    <div className="tag-list">{job.technologies.map(tag => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap content-section skills-section" id="skills">
          <SectionHeading eyebrow="TECHNICAL TOOLKIT / 03" title={<>A broad toolkit.<br /><em>Built for problem-solving.</em></>} detail="Technologies and areas of knowledge listed in my resume, grouped by discipline." />
          <div className="resume-skills-grid">
            {skills.map(({ icon: Icon, title, items }, i) => (
              <motion.div className="resume-skill-card" key={title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
                <div className="skill-card-top"><Icon size={21} strokeWidth={1.5} /><span>0{i + 1}</span></div>
                <h3>{title}</h3>
                <div className="resume-skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="experience-section" id="education">
          <div className="section-wrap content-section education-grid">
            <div><span className="eyebrow">EDUCATION / 04</span><h2>Grounded in<br /><em>engineering.</em></h2></div>
            <div className="education-card">
              <GraduationCap size={24} strokeWidth={1.4} />
              <span className="eyebrow">JUNE 2019</span>
              <h3>Bachelor of Science</h3>
              <p>Engineering & Information Science</p>
              <strong>Shandong University</strong>
              <small>Jinan, Shandong</small>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">LET’S CONNECT / 05</span>
            <h2>Have a project<br /><em>in mind?</em></h2>
            <p>For professional opportunities, collaborations, or a conversation about building useful software, feel free to reach out.</p>
            <a className="button button-light" href="mailto:alan.grant199653@gmail.com">alan.grant199653@gmail.com <ArrowUpRight size={17} /></a>
            <div className="contact-orbit">✳</div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home">AG<span>.</span></a>
        <span>ALAN GRANT · FULL-STACK DEVELOPER</span>
        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="mailto:alan.grant199653@gmail.com" aria-label="Email"><Mail size={17} /></a>
        </div>
        <span>© {new Date().getFullYear()} ALAN GRANT</span>
      </footer>
    </div>
  );
}

export default App;
