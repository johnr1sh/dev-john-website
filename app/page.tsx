"use client";

import { useEffect, useState } from "react";
import Experience from "@/components/experience";

const projects = [
  {
    number: "01",
    name: "ScanTrack",
    type: "Attendance management · Research project",
    description: "A QR-based attendance workflow designed to make classroom attendance clearer, faster, and easier to manage.",
    tags: ["Next.js", "Firebase", "PWA"],
    mark: "ST",
    tone: "mint"
  },
  {
    number: "02",
    name: "HugeSmile AI",
    type: "AI product · Independent venture",
    description: "An evolving AI initiative exploring practical tools and more useful ways to work with technology.",
    tags: ["AI", "Web apps", "Product"],
    mark: "H/",
    tone: "orange"
  },
  {
    number: "03",
    name: "SITS Platform",
    type: "Organization platform · Web development",
    description: "A digital home for a student technology organization, with an emphasis on useful information and accessible experiences.",
    tags: ["React", "Web design", "Systems"],
    mark: "S.",
    tone: "blue"
  }
];

const services = [
  ["01", "Websites that work", "Fast, considered websites that explain what you do and make the next step obvious."],
  ["02", "Web applications", "Purpose-built tools, dashboards, and workflows shaped around real operational needs."],
  ["03", "Business systems", "Booking, inquiry, and management experiences that reduce friction for customers and teams."],
  ["04", "Product development", "From a clear first version to a more capable product, built with care and room to grow."]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [year, setYear] = useState("2026");

  useEffect(() => setYear(String(new Date().getFullYear())), []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Dev. John home" onClick={closeMenu}>
          <span className="wordmark-dot">D</span><span>DEV. JOHN</span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {[["About", "#about"], ["Services", "#services"], ["Work", "#work"], ["Process", "#process"]].map(([label, href]) =>
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          )}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Start a project <span>↗</span></a>
        </nav>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> INDEPENDENT DEVELOPER <span className="eyebrow-line" /> AVAILABLE FOR SELECT PROJECTS</div>
          <h1>Good ideas<br />deserve <em>good</em><br /><span className="outline-word">execution.</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">I’m John — a self-taught full-stack developer building thoughtful websites, useful applications, and digital systems for people with something worth building.</p>
            <a className="round-link" href="#work" aria-label="Explore selected work">↓</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract interactive 3D artwork">
          <div className="visual-grid" />
          <Experience />
          <div className="visual-label visual-label-top">FIG. 001 / DIGITAL FORM</div>
          <div className="visual-label visual-label-bottom"><span>DESIGN × ENGINEERING</span><span>0° — 360°</span></div>
          <div className="visual-crosshair">+</div>
        </div>
        <div className="hero-index"><span>01 / 05</span><span>SCROLL TO EXPLORE</span><span>PHILIPPINES · WORKING WORLDWIDE</span></div>
      </section>

      <section className="intro section-shell" id="about">
        <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
        <div className="intro-content">
          <h2>I build for the<br /><span>space between</span><br />an idea and <em>reality.</em></h2>
          <div className="intro-aside">
            <p className="large-copy">Technology should make things clearer, simpler, and more possible. That belief shapes how I approach every project — from the first conversation to the final detail.</p>
            <p>Based in Southern Leyte, Philippines. Working remotely with clients and collaborators across borders.</p>
            <a className="text-link" href="#contact">A project in mind? <span>Let’s talk ↗</span></a>
          </div>
        </div>
      </section>

      <section className="services section-shell" id="services">
        <div className="section-heading">
          <div className="section-kicker"><span>02</span> WHAT I CAN HELP WITH</div>
          <p>Digital work, made<br />with intention.</p>
        </div>
        <div className="service-list">
          {services.map(([number, title, description]) =>
            <article className="service-row" key={number}>
              <span className="service-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="service-arrow">↗</span>
            </article>
          )}
        </div>
      </section>

      <section className="work section-shell" id="work">
        <div className="work-heading">
          <div><div className="section-kicker"><span>03</span> SELECTED WORK & EXPERIMENTS</div><h2>Things made<br /><em>to matter.</em></h2></div>
          <p>A selection of projects, experiments, and ongoing work. Each one starts with a problem worth understanding.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) =>
            <article className="project-card" key={project.number}>
              <div className={`project-art ${project.tone}`}>
                <span className="project-art-index">PROJECT / {project.number}</span>
                <span className="project-monogram">{project.mark}</span>
                <span className="project-art-caption">INDEPENDENT DIGITAL WORK</span>
              </div>
              <div className="project-meta"><span>{project.type}</span><span>{project.number} — 03</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </article>
          )}
        </div>
        <p className="work-note">Some work is ongoing or developed in an academic and community context. Project details are shared with that context in mind.</p>
      </section>

      <section className="manifesto">
        <div className="manifesto-inner">
          <span className="manifesto-mark">“</span>
          <p>Fruits are measured by <em>humility,</em><br />not by title.</p>
          <span className="manifesto-credit">A PRINCIPLE I TRY TO BUILD BY</span>
        </div>
      </section>

      <section className="process section-shell" id="process">
        <div className="section-heading">
          <div className="section-kicker"><span>04</span> HOW I WORK</div>
          <p>Clear thinking.<br />Careful making.</p>
        </div>
        <div className="process-grid">
          {[["01", "Understand", "We start with your goals, your customers, and the problem the work needs to solve."], ["02", "Shape", "I turn the conversation into a practical direction, scope, and shared expectations."], ["03", "Build", "The work takes shape in focused iterations, with progress kept visible."], ["04", "Refine & launch", "We test the details, prepare the handover, and make sure the result is ready for real use."]].map(([n, title, body]) =>
            <article className="process-step" key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></article>
          )}
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div className="section-kicker"><span>05</span> HAVE SOMETHING IN MIND?</div>
        <div className="contact-layout">
          <h2>Let’s make<br /><em>it happen.</em></h2>
          <div className="contact-aside">
            <p>Tell me what you’re working on. A clear brief is helpful, but a rough idea is a good place to start.</p>
            <a className="contact-email" href="mailto:hugesm il3@gmail.com".replace(" ", "")>hugesmile3@gmail.com <span>↗</span></a>
            <a className="contact-cta" href="https://johnrish.site/book" target="_blank" rel="noreferrer">Book a conversation <span>↗</span></a>
            <p className="contact-location">SOUTHERN LEYTE, PHILIPPINES<br />WORKING REMOTELY · EN / AR</p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-mark" href="#top">DEV. JOHN<span>®</span></a>
        <span>INDEPENDENT BY NATURE. INTENTIONAL BY DESIGN.</span>
        <div><a href="https://github.com/johnr1sh" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://johnrish.site" target="_blank" rel="noreferrer">PORTFOLIO ↗</a></div>
        <span>© {year} DEV. JOHN</span>
      </footer>
    </main>
  );
}