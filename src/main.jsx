import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Mail, Menu, Sparkles } from 'lucide-react';
import './styles.css';

const projects = [
  { number: '01', name: 'Sonder', type: 'Brand identity · Digital product', year: '2025', color: 'peach', visual: 'sonder', label: 'A little more human.' },
  { number: '02', name: 'Fieldnotes', type: 'Product design · Development', year: '2024', color: 'blue', visual: 'fieldnotes', label: 'Make room to think.' },
  { number: '03', name: 'Goodside', type: 'Art direction · E-commerce', year: '2024', color: 'green', visual: 'goodside', label: 'Everyday, better.' },
];

const skills = ['React', 'TypeScript', 'JavaScript', 'CSS & Sass', 'Figma', 'Design systems', 'Prototyping', 'Accessibility'];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [year, setYear] = React.useState(new Date().getFullYear());
  React.useEffect(() => setYear(new Date().getFullYear()), []);

  return <>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Alex Morgan home"><span className="brand-mark">a.</span><span>Alex Morgan</span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><Menu size={20}/></button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#work" onClick={() => setMenuOpen(false)}>Work</a><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a><a href="#contact" onClick={() => setMenuOpen(false)} className="nav-contact">Let’s talk <ArrowUpRight size={14}/></a>
      </nav>
    </header>
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> INDEPENDENT DESIGNER & DEVELOPER <span className="location">· BROOKLYN, NY</span></div>
          <h1>Thoughtful digital<br/>experiences, <span className="serif">made human.</span></h1>
          <p className="hero-sub">I’m Alex — a designer who codes, and a developer who cares about the details. I make digital products that feel a little more like people.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDown size={16}/></a><a className="text-link" href="#about">A little about me <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="hero-art" aria-label="Abstract artwork with a bright orange sun and wavy landscape" role="img">
          <div className="art-note">FIG. 01 <span>somewhere in between</span></div>
          <div className="sun"/><div className="hill hill-back"/><div className="hill hill-front"/><div className="art-stamp">MAKE<br/>GOOD<br/>THINGS<span>✳</span></div>
          <div className="art-caption"><span>CURIOUS BY NATURE</span><span>EST. 1996</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></a>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-label"><span>01 / ABOUT ME</span><span className="label-line"/></div>
        <div className="intro-grid"><h2>Designing with<br/>a <span className="serif">little more</span><br/>feeling.</h2><div className="intro-body"><p className="lead">Good work should work well. Great work should make you feel something.</p><p>I’m a Brooklyn-based designer and front-end developer with a soft spot for bold ideas, considered details, and the people on the other side of the screen. Over the last 6 years, I’ve partnered with small teams and big thinkers to bring meaningful digital experiences to life.</p><p>When I’m not at my desk, you’ll find me hunting down a new corner of the city, filling sketchbooks, or making a very ambitious dinner.</p><a className="text-link" href="#contact">More about me <ArrowUpRight size={15}/></a></div></div>
        <div className="stats"><div><strong>06<span>+</span></strong><small>YEARS MAKING</small></div><div><strong>24</strong><small>PROJECTS SHIPPED</small></div><div><strong>11</strong><small>HAPPY COLLABORATORS</small></div><div className="stats-aside"><Sparkles size={17}/><span>Good things happen<br/>when we make them together.</span></div></div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-label"><span>02 / SELECTED WORK</span><span className="label-line"/><span className="label-meta">A FEW RECENT FAVORITES · 2024—25</span></div>
        <div className="work-heading"><h2>A little bit of<br/><span className="serif">what I do.</span></h2><p>Different challenges, same intention:<br/>make the useful feel wonderful.</p></div>
        <div className="project-list">{projects.map(project => <a className="project" href="#contact" key={project.number} aria-label={`${project.name} project, get in touch for details`}>
          <div className={`project-art ${project.color}`}><span className="project-index">({project.number})</span><div className={`project-shape ${project.visual}`}><span>{project.label}</span></div><span className="project-open"><ArrowUpRight size={17}/></span></div>
          <div className="project-info"><div><h3>{project.name}</h3><span>{project.type}</span></div><span>{project.year}</span></div>
        </a>)}</div>
      </section>

      <section className="skills section-wrap" id="skills">
        <div className="section-label"><span>03 / THE TOOLKIT</span><span className="label-line"/><span className="label-meta">A MIX OF LEFT & RIGHT BRAIN</span></div>
        <div className="skills-grid"><div><h2>Good ideas,<br/><span className="serif">good tools.</span></h2><p>From first sketch to final line of code, I like being part of the whole process.</p></div><div className="skill-cloud">{skills.map((skill, i) => <span className={i < 4 ? 'skill-pill skill-featured' : 'skill-pill'} key={skill}>{skill}<span>{String(i + 1).padStart(2, '0')}</span></span>)}</div></div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-label"><span>04 / SAY HELLO</span><span className="label-line"/><span className="label-meta">OPEN FOR SELECT PROJECTS</span></div>
        <div className="contact-main"><div><div className="eyebrow"><span className="status-dot"/> CURRENTLY TAKING ON NEW WORK</div><h2>Have a good one<br/><span className="serif">in mind?</span></h2><p>I’d love to hear about it. Tell me what you’re dreaming up and let’s see where it goes.</p></div><a className="contact-button" href="mailto:hello@alexmorgan.design"><span>Tell me about it</span><ArrowUpRight size={22}/></a></div>
        <div className="contact-bottom"><a href="mailto:hello@alexmorgan.design"><Mail size={16}/> hello@alexmorgan.design</a><div className="socials"><a href="https://github.com" aria-label="GitHub">gh.</a><a href="https://linkedin.com" aria-label="LinkedIn">in.</a><a href="https://instagram.com" aria-label="Instagram">ig.</a></div></div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">a.</span><span>Alex Morgan</span></a><span>DESIGNED WITH INTENTION, BUILT WITH CARE.</span><span>© {year} ALEX MORGAN</span></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
