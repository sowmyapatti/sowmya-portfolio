import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Code2, Layers3, Database, BriefcaseBusiness, GraduationCap, ExternalLink, Menu, X } from 'lucide-react';
import { useState } from 'react';
import profilePhoto from './assets/sowmya-profile.jpeg';

const projects = [
  {
    number: '01', type: 'WEB APPLICATION', title: 'CRM Application',
    description: 'A CRM interface focused on clear business workflows, organized information, and a straightforward user experience.',
    stack: ['React', 'TypeScript', 'Responsive UI'], url: 'https://organization-crm.vercel.app/', action: 'View live application',
  },
  {
    number: '02', type: 'WEB APPLICATION', title: 'Shopping Mall Website',
    description: 'A shopping mall web experience with a clean layout and user-friendly navigation across its key sections.',
    stack: ['React', 'JavaScript', 'CSS'], url: 'https://manjunatha-shopping-mall-lt5b.vercel.app/', action: 'View live application',
  },
  {
    number: '03', type: 'COMPANY WEBSITE', title: 'Quantum Digital Labs',
    description: 'The official website of the organization where I work as an Associate Software Engineer.',
    stack: ['Frontend', 'Web UI'], url: 'https://www.quantumdigitallabs.com/', action: 'Visit company website',
  },
];

const skillGroups = [
  { icon: Code2, title: 'Programming Languages', skills: ['Python', 'Core Java', 'SQL'] },
  { icon: Layers3, title: 'Libraries & Frameworks', skills: ['NumPy', 'Pandas', 'Streamlit'] },
  { icon: Database, title: 'Core Concepts', skills: ['SDLC', 'OOPs', 'DBMS', 'AI Fundamentals'] },
  { icon: BriefcaseBusiness, title: 'Web Technologies', skills: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { icon: Code2, title: 'Development Tools', skills: ['Visual Studio Code', 'MySQL Workbench'] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

  return <>
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}>PS<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href="mailto:sowmyapatti8@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> PROFESSIONAL PORTFOLIO</div>
          <h1>Associate Software<br /><span>Engineer</span></h1>
          <p className="hero-lead"><strong>Pathi Sowmya</strong> · Frontend Developer<br />I build clean, responsive, and user-friendly web interfaces, with a focus on React.js and modern frontend development.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#contact">Get in touch <ArrowDown size={15} /></a>
          </div>
          <div className="hero-meta"><span><MapPin size={15} /> Hyderabad, India</span><span>Open to learning & collaboration</span></div>
        </div>
        <div className="hero-visual">
          <div className="orbit"></div>
          <div className="orbit orbit-two"></div>
          <figure className="portrait-frame">
            <img src={profilePhoto} alt="Pathi Sowmya" />
          </figure>
          <div className="floating-note"><span className="note-mark"><Code2 size={18}/></span><span><strong>Frontend Developer</strong><small>React.js · UI Development</small></span></div>
          <div className="visual-index">HYDERABAD, INDIA <span>·</span> 2026</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /></div>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>
        <div className="about-grid">
          <h2>Curious by nature.<br /><span>Developer by choice.</span></h2>
          <div className="about-content"><p>I’m a Computer Science and Engineering graduate (IoT) with a strong interest in frontend development and building useful digital products. I enjoy learning new technologies, solving problems, and collaborating with teams to bring ideas to life.</p><p>My experience includes working on web interfaces and contributing to product development in a professional environment.</p>
            <div className="quick-facts"><div><strong>9.08</strong><small>Academic GPA</small></div><div><strong>2026</strong><small>Graduation year</small></div><div><strong>React</strong><small>Frontend focus</small></div></div>
          </div>
        </div>
      </section>

      <section className="skills section-wrap section-pad" id="skills">
        <div className="section-kicker">02 / TOOLKIT</div>
        <div className="section-heading"><h2>Skills & technologies</h2><p>A practical toolkit across programming, web development, data libraries, and software fundamentals.</p></div>
        <div className="skill-grid">{skillGroups.map(group => <article className="skill-card" key={group.title}><div className="skill-icon"><group.icon size={21} /></div><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>
      </section>

      <section className="experience section-wrap section-pad" id="experience">
        <div className="section-kicker">03 / EXPERIENCE</div>
        <div className="section-heading"><h2>Where I work</h2><p>Learning, contributing, and growing through real-world product development.</p></div>
        <article className="experience-card">
          <div className="exp-date">AUG 2026 — PRESENT</div>
          <div className="exp-main"><div className="exp-title-row"><div><h3>Associate Software Engineer</h3><p className="company">Quantum Digital Labs Pvt. Ltd.</p></div><span className="current-pill"><i /> CURRENT</span></div>
            <p className="exp-summary">Working with the frontend team to develop and improve user-facing web experiences.</p>
            <ul><li>Developing responsive and user-friendly interfaces for web applications.</li><li>Building and refining reusable UI components using React.js.</li><li>Working with HTML, CSS, JavaScript, and TypeScript to implement frontend features.</li><li>Collaborating with teammates to connect UI components with application APIs and improve usability.</li></ul>
          </div>
        </article>
        <article className="experience-card previous-exp">
          <div className="exp-date">MAY — JUNE 2025</div>
          <div className="exp-main"><h3>Digital Innovation Intern</h3><p className="company">Apollo Health and Lifestyle Ltd. · Hyderabad</p><p className="exp-summary">Contributed to Sugar Track, a diabetes management platform for patients and doctors, featuring meal logging, personalized diet plans, and health tracking.</p></div>
        </article>
      </section>

      <section className="projects section-wrap section-pad" id="projects">
        <div className="section-kicker">04 / SELECTED WORK</div>
        <div className="section-heading project-heading"><h2>Projects in focus<span>.</span></h2><p>A selection of web experiences and applications.</p></div>
        <div className="project-grid">{projects.map(project => <article className="project-card" key={project.number}>
          <div className="project-top"><span>{project.number} / {project.type}</span><a href={project.url} target="_blank" rel="noreferrer" aria-label={project.action}><ArrowUpRight size={20} /></a></div>
          <div className="project-art"><div className="art-window"><div className="window-dots"><i/><i/><i/></div><div className="art-lines"><b/><b/><b/></div><div className="art-blocks"><i/><i/><i/></div></div><span className="art-caption">{project.number}</span></div>
          <h3>{project.title}</h3><p>{project.description}</p>
          <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
          <a className="project-link" href={project.url} target="_blank" rel="noreferrer">{project.action} <ExternalLink size={14}/></a>
        </article>)}</div>
        <div className="additional-projects"><div><span className="mini-label">ALSO EXPLORED</span><h3>Academic projects</h3></div><div className="academic-list"><p><strong>AI-Powered Medical Symptom Analyzer</strong><span>Healthcare chatbot built with Python and Streamlit to provide symptom-based guidance.</span></p><p><strong>Ambulance Traffic Signal System</strong><span>IoT-based concept to prioritize emergency vehicles and support faster passage through traffic.</span></p></div></div>
      </section>

      <section className="education section-wrap section-pad">
        <div className="section-kicker">05 / EDUCATION</div>
        <div className="education-row"><div className="education-icon"><GraduationCap size={24}/></div><div><h3>Bachelor of Technology — Computer Science & Engineering (IoT)</h3><p>MRECW · 2022–2026</p></div><strong>9.08 GPA</strong></div>
      </section>

      <section className="contact section-wrap section-pad" id="contact">
        <div className="section-kicker">06 / CONTACT</div>
        <div className="contact-content"><div><h2>Have a project<br /><span>in mind?</span></h2><p>Let’s connect and create something meaningful together.</p></div><a className="contact-mail" href="mailto:sowmyapatti8@gmail.com">sowmyapatti8@gmail.com <ArrowUpRight /></a></div>
        <div className="contact-details"><a href="tel:9030083281"><Phone size={15}/> +91 90300 83281</a><a href="https://www.linkedin.com/in/pathi-sowmya-35318829b" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn <ArrowUpRight size={13}/></a><a href="https://github.com/sowmyapatti" target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={13}/></a><a href="mailto:sowmyapatti8@gmail.com"><Mail size={15}/> Email <ArrowUpRight size={13}/></a></div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home">PS<span>.</span></a><span>Designed & built with care · © 2026 Pathi Sowmya</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}

export default App;
