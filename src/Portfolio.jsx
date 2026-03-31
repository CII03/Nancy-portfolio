import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Projects", "Skills", "Contact"];

const PROJECTS = [
  {
    id: 1,
    title: "Zenta — Fintech SaaS Landing Page",
    desc: "A conversion-focused landing page for a digital payments product, featuring a live interactive currency converter, auto-scrolling FX ticker, pricing section, and scroll-triggered animations.",
    tags: ["React", "Tailwind CSS", "CSS Animations"],
    link: "https://zenta-pi.vercel.app",
    num: "01",
  },
  {
    id: 2,
    title: "Flo — Personal Finance Tracker",
    desc: "A full-featured finance app with a two-tone dashboard, income/expense tracking, a hand-built SVG donut chart, category breakdown, and full CRUD — all state managed with React hooks.",
    tags: ["React", "State Management", "SVG Charts"],
    link: "https://flo-ten-rouge.vercel.app",
    num: "02",
  },
  {
    id: 3,
    title: "Portfolio Website",
    desc: "This very portfolio — designed and built from scratch with React and Tailwind CSS, featuring scroll-triggered animations, a mobile-responsive layout, and a clean editorial aesthetic.",
    tags: ["React", "Tailwind CSS", "Animation"],
    link: "https://nancy-portfolio-zeta.vercel.app",
    num: "03",
  },
];

const SKILLS = [
  { name: "React", level: 85 },
  { name: "Tailwind CSS", level: 90 },
  { name: "JavaScript", level: 80 },
  { name: "HTML & CSS", level: 95 },
  { name: "Git & GitHub", level: 75 },
  { name: "Responsive Design", level: 90 },
];

const TOOLS = ["VS Code", "Figma", "Vercel", "GitHub", "npm", "Chrome DevTools"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedBar({ level, inView }) {
  return (
    <div style={{ height: 1, width: "100%", background: "#f0ede8", marginTop: 8 }}>
      <div
        style={{
          height: "100%", background: "#1a1a1a",
          transition: "width 1s ease-out",
          width: inView ? `${level}%` : "0%",
        }}
      />
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const [heroRef, heroInView] = useInView(0.1);
  const [aboutRef, aboutInView] = useInView(0.1);
  const [projectsRef, projectsInView] = useInView(0.1);
  const [skillsRef, skillsInView] = useInView(0.1);
  const [contactRef, contactInView] = useInView(0.1);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fafaf8", color: "#1a1a1a", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: #1a1a1a; color: #fafaf8; }

        .fade-up { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-up.visible { opacity: 1; transform: translateY(0); }
        .fade-up.d1 { transition-delay: 0.1s; }
        .fade-up.d2 { transition-delay: 0.2s; }
        .fade-up.d3 { transition-delay: 0.3s; }
        .fade-up.d4 { transition-delay: 0.4s; }
        .fade-up.d5 { transition-delay: 0.5s; }
        .fade-up.d6 { transition-delay: 0.6s; }

        .underline-link { position: relative; text-decoration: none; color: inherit; }
        .underline-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: currentColor; transition: width 0.3s ease; }
        .underline-link:hover::after { width: 100%; }

        .project-card { border: 1px solid #e8e6e0; transition: border-color 0.3s ease, transform 0.3s ease; background: #fff; }
        .project-card:hover { border-color: #1a1a1a; transform: translateY(-3px); }

        .btn-primary { display: inline-block; background: #1a1a1a; color: #fafaf8; padding: 14px 36px; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 500; cursor: pointer; border: 1px solid #1a1a1a; transition: background 0.25s ease, color 0.25s ease; font-family: inherit; }
        .btn-primary:hover { background: transparent; color: #1a1a1a; }

        .btn-outline { display: inline-block; background: transparent; color: #1a1a1a; padding: 12px 28px; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 500; cursor: pointer; border: 1px solid #1a1a1a; transition: background 0.25s ease, color 0.25s ease; font-family: inherit; }
        .btn-outline:hover { background: #1a1a1a; color: #fafaf8; }

        .input-field { width: 100%; border: none; border-bottom: 1px solid #d4d0c8; background: transparent; padding: 12px 0; font-size: 15px; font-family: inherit; color: #1a1a1a; outline: none; transition: border-color 0.3s ease; }
        .input-field:focus { border-bottom-color: #1a1a1a; }
        .input-field::placeholder { color: #b0ac9f; }
        textarea.input-field { resize: none; }

        .nav-dot { width: 5px; height: 5px; background: #1a1a1a; border-radius: 50%; display: inline-block; margin-right: 8px; vertical-align: middle; }

        .p-section { padding: 100px 48px; max-width: 1100px; margin: 0 auto; }
        .p-nav { padding: 0 48px; }
        .p-divider { max-width: 1100px; margin: 0 auto; padding: 0 48px; }
        .p-footer { padding: 32px 48px; }

        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
        .skills-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 80px; }

        .project-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: nowrap; }

        .desktop-nav { display: flex; gap: 36px; align-items: center; }
        .mobile-menu-btn { display: none; }

        @media (max-width: 768px) {
          .p-section { padding: 64px 20px; }
          .p-nav { padding: 0 20px; }
          .p-divider { padding: 0 20px; }
          .p-footer { padding: 28px 20px; flex-direction: column; align-items: flex-start; gap: 12px; }

          .desktop-nav { display: none; }
          .mobile-menu-btn { display: block; }

          .two-col { grid-template-columns: 1fr; gap: 40px; }
          .skills-col { grid-template-columns: 1fr; gap: 20px; }

          .project-row { flex-direction: column; align-items: flex-start; }
          .project-view-link { margin-top: 16px !important; }
        }

        @media (max-width: 480px) {
          .p-section { padding: 56px 16px; }
          .p-nav { padding: 0 16px; }
        }
      `}</style>

      <nav
        className="p-nav"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
          background: scrolled ? "rgba(250,250,248,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid #e8e6e0" : "1px solid transparent",
          transition: "all 0.4s ease",
        }}
      >
        <span
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, letterSpacing: "0.04em", cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Nancy<span style={{ fontStyle: "italic", fontWeight: 400 }}> Ayoola</span>
        </span>

        <div className="desktop-nav">
          {NAV_LINKS.map((l) => (
            <button key={l} onClick={() => scrollTo(l.toLowerCase())} className="underline-link"
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "inherit", color: "#1a1a1a", fontWeight: 500 }}>
              {l}
            </button>
          ))}
        </div>

        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 6 }}>
          <div style={{ width: 22, display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{ height: 1.5, background: "#1a1a1a", display: "block", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(6.5px)" : "none" }} />
            <span style={{ height: 1.5, background: "#1a1a1a", display: "block", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ height: 1.5, background: "#1a1a1a", display: "block", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-6.5px)" : "none" }} />
          </div>
        </button>

        {menuOpen && (
          <div style={{
            position: "fixed", top: 64, left: 0, right: 0, bottom: 0,
            background: "#fafaf8", borderTop: "1px solid #e8e6e0",
            padding: "24px 20px", display: "flex", flexDirection: "column", zIndex: 99,
          }}>
            {NAV_LINKS.map((l) => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "inherit", textAlign: "left", color: "#1a1a1a", fontWeight: 500, padding: "18px 0", borderBottom: "1px solid #e8e6e0" }}>
                {l}
              </button>
            ))}
          </div>
        )}
      </nav>

      <section id="hero" ref={heroRef} className="p-section"
        style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: 120, paddingBottom: 80 }}>
        <div className={`fade-up d1 ${heroInView ? "visible" : ""}`}>
          <p style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8a8678", marginBottom: 28, fontWeight: 500 }}>
            <span className="nav-dot" />Frontend Developer
          </p>
        </div>

        <h1 className={`fade-up d2 ${heroInView ? "visible" : ""}`}
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3rem, 12vw, 6.5rem)", fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.01em", marginBottom: 32 }}>
          Nancy I.<br />
          <span style={{ fontStyle: "italic", fontWeight: 400 }}>Ayoola</span>
        </h1>

        <p className={`fade-up d3 ${heroInView ? "visible" : ""}`}
          style={{ fontSize: "clamp(15px, 2vw, 18px)", lineHeight: 1.75, color: "#4a4840", maxWidth: 480, marginBottom: 48, fontWeight: 300 }}>
          I build clean, thoughtful interfaces with React and Tailwind CSS, focused on making products that feel as good as they look.
        </p>

        <div className={`fade-up d4 ${heroInView ? "visible" : ""}`} style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => scrollTo("projects")}>View My Work</button>
          <button className="btn-outline" onClick={() => scrollTo("contact")}>Get In Touch</button>
        </div>

        <div className={`fade-up d5 ${heroInView ? "visible" : ""}`} style={{ marginTop: 80, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 1, background: "#b0ac9f" }} />
          <span style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#b0ac9f" }}>Scroll to explore</span>
        </div>
      </section>

      <section id="about" ref={aboutRef} className="p-section">
        <div className="two-col">
          <div>
            <p className={`fade-up d1 ${aboutInView ? "visible" : ""}`}
              style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a8678", marginBottom: 20, fontWeight: 500 }}>
              <span className="nav-dot" />About Me
            </p>
            <h2 className={`fade-up d2 ${aboutInView ? "visible" : ""}`}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 600, lineHeight: 1.15, marginBottom: 28 }}>
              Turning ideas into<br /><span style={{ fontStyle: "italic", fontWeight: 400 }}>elegant interfaces</span>
            </h2>
          </div>
          <div>
            <p className={`fade-up d3 ${aboutInView ? "visible" : ""}`}
              style={{ fontSize: 15, lineHeight: 1.85, color: "#4a4840", marginBottom: 20, fontWeight: 300 }}>
              I'm Nancy, a frontend developer with 6 months of intensive training in building modern web applications. I'm passionate about the intersection of design and engineering, creating interfaces that are intuitive, accessible, and visually refined.
            </p>
            <p className={`fade-up d4 ${aboutInView ? "visible" : ""}`}
              style={{ fontSize: 15, lineHeight: 1.85, color: "#4a4840", marginBottom: 36, fontWeight: 300 }}>
              My focus is on React and Tailwind CSS, and I care deeply about writing clean, maintainable code that stands up to real-world use. Currently seeking a frontend internship where I can grow, contribute, and build great things.
            </p>
            <div className={`fade-up d5 ${aboutInView ? "visible" : ""}`} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="https://github.com/CII03" target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: 12, padding: "10px 22px" }}>GitHub ↗</a>
              <a href="https://www.linkedin.com/in/nancy-ayoola-1179b4250" target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: 12, padding: "10px 22px" }}>LinkedIn ↗</a>
              <a href= "https://drive.google.com/file/d/1ny9ELEtTzX0YFbJJRZ9VeemcsHsHOfAR/view?usp=sharing" className="btn-outline" style={{ fontSize: 12, padding: "10px 22px" }}>Resume ↗</a>
            </div>
          </div>
        </div>
      </section>

      <div className="p-divider"><div style={{ height: 1, background: "#e8e6e0" }} /></div>

      <section id="projects" ref={projectsRef} className="p-section">
        <p className={`fade-up d1 ${projectsInView ? "visible" : ""}`}
          style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a8678", marginBottom: 20, fontWeight: 500 }}>
          <span className="nav-dot" />Selected Work
        </p>
        <h2 className={`fade-up d2 ${projectsInView ? "visible" : ""}`}
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 600, lineHeight: 1.15, marginBottom: 60 }}>
          Projects I've<br /><span style={{ fontStyle: "italic", fontWeight: 400 }}>built with care</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {PROJECTS.map((p, i) => (
            <div key={p.id}
              className={`fade-up d${i + 2} ${projectsInView ? "visible" : ""} project-card`}
              style={{ padding: "28px 24px", borderRadius: 2 }}>
              <div className="project-row">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
                    <span style={{ fontSize: 11, color: "#b0ac9f", letterSpacing: "0.1em", fontWeight: 500, flexShrink: 0 }}>{p.num}</span>
                    <h3 style={{ fontSize: "clamp(15px, 2.5vw, 18px)", fontWeight: 600, letterSpacing: "-0.01em" }}>{p.title}</h3>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: "#4a4840", fontWeight: 300, maxWidth: 520 }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
                    {p.tags.map((t) => (
                      <span key={t} style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", padding: "5px 12px", border: "1px solid #e8e6e0", color: "#6a6660", fontWeight: 500 }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <a href={p.link} target="_blank" rel="noreferrer" className="underline-link project-view-link"
                  style={{ fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 500, whiteSpace: "nowrap", flexShrink: 0 }}>
                  View Project ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="p-divider"><div style={{ height: 1, background: "#e8e6e0" }} /></div>

      <section id="skills" ref={skillsRef} className="p-section">
        <p className={`fade-up d1 ${skillsInView ? "visible" : ""}`}
          style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a8678", marginBottom: 20, fontWeight: 500 }}>
          <span className="nav-dot" />Skills
        </p>
        <h2 className={`fade-up d2 ${skillsInView ? "visible" : ""}`}
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 600, lineHeight: 1.15, marginBottom: 60 }}>
          What I work<br /><span style={{ fontStyle: "italic", fontWeight: 400 }}>with & know</span>
        </h2>

        <div className="skills-col">
          {SKILLS.map((s, i) => (
            <div key={s.name} className={`fade-up d${Math.min(i + 2, 6)} ${skillsInView ? "visible" : ""}`}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 500, letterSpacing: "-0.01em" }}>{s.name}</span>
                <span style={{ fontSize: 12, color: "#8a8678", fontWeight: 400 }}>{s.level}%</span>
              </div>
              <AnimatedBar level={s.level} inView={skillsInView} />
            </div>
          ))}
        </div>

        <div className={`fade-up d5 ${skillsInView ? "visible" : ""}`}
          style={{ marginTop: 60, padding: "28px 24px", border: "1px solid #e8e6e0", background: "#fff" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8a8678", marginBottom: 20, fontWeight: 500 }}>Tools & Environment</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {TOOLS.map((t) => (
              <span key={t} style={{ fontSize: 13, padding: "8px 16px", background: "#f4f2ee", color: "#4a4840", fontWeight: 400 }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="p-divider"><div style={{ height: 1, background: "#e8e6e0" }} /></div>

      <section id="contact" ref={contactRef} className="p-section">
        <div className="two-col">
          <div>
            <p className={`fade-up d1 ${contactInView ? "visible" : ""}`}
              style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a8678", marginBottom: 20, fontWeight: 500 }}>
              <span className="nav-dot" />Contact
            </p>
            <h2 className={`fade-up d2 ${contactInView ? "visible" : ""}`}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 600, lineHeight: 1.15, marginBottom: 24 }}>
              Let's build<br /><span style={{ fontStyle: "italic", fontWeight: 400 }}>something great</span>
            </h2>
            <p className={`fade-up d3 ${contactInView ? "visible" : ""}`}
              style={{ fontSize: 15, lineHeight: 1.85, color: "#4a4840", fontWeight: 300, marginBottom: 36 }}>
              I'm actively looking for frontend internship opportunities. If you have a role, a project, or just want to talk, I'd love to hear from you.
            </p>
            <div className={`fade-up d4 ${contactInView ? "visible" : ""}`}>
              <a href="mailto:nancyayoola25@outlook.com" className="underline-link"
                style={{ fontSize: 15, fontWeight: 500, display: "block", marginBottom: 8 }}>
                nancyayoola25@outlook.com
              </a>
              <a href="https://www.linkedin.com/in/nancy-ayoola-1179b4250" target="_blank" rel="noreferrer" className="underline-link"
                style={{ fontSize: 15, fontWeight: 500, display: "block", color: "#4a4840" }}>
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className={`fade-up d3 ${contactInView ? "visible" : ""}`}>
            {sent ? (
              <div style={{ padding: "48px 0" }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 600, marginBottom: 12 }}>
                  Message <span style={{ fontStyle: "italic", fontWeight: 400 }}>received.</span>
                </p>
                <p style={{ fontSize: 14, color: "#4a4840", fontWeight: 300 }}>Thank you for reaching out — I'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                <input className="input-field" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                <input className="input-field" type="email" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                <textarea className="input-field" placeholder="Your Message" rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="p-footer" style={{ borderTop: "1px solid #e8e6e0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, maxWidth: "100%" }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, fontWeight: 600 }}>
          Nancy<span style={{ fontStyle: "italic", fontWeight: 400 }}> Ayoola</span>
        </span>
        <span style={{ fontSize: 12, color: "#8a8678", letterSpacing: "0.06em" }}>© 2025 · Built with React & Tailwind CSS</span>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {NAV_LINKS.map((l) => (
            <button key={l} onClick={() => scrollTo(l.toLowerCase())}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "inherit", color: "#8a8678" }}>
              {l}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
