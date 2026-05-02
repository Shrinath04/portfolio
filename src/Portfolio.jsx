import { useState, useEffect } from "react";

const skills = {
  "Languages": ["Java", "Python", "JavaScript", "TypeScript", "HTML5", "CSS3"],
  "Frameworks": ["Spring Boot 3+", "React", "Node.js", "Spring Security", "JPA/Hibernate"],
  "Databases & Messaging": ["MySQL", "MongoDB", "Redis", "Kafka", "Elasticsearch"],
  "Cloud & DevOps": ["Docker", "Kubernetes", "AWS", "Azure", "GitHub Actions", "Jenkins", "GitLab CI"],
  "Architecture": ["Microservices", "Distributed Systems", "REST APIs", "Multi-tenancy", "RBAC", "High Availability", "Fault Tolerance"],
  "Tools & Practices": ["Git", "Mercurial", "IntelliJ IDEA", "VS Code", "Postman", "GitHub Copilot", "TDD", "CI/CD", "OWASP", "Agile/Scrum"],
};

const bullets = [
  "Architected a high-availability, multi-entity inventory management system enabling M:N consumable-to-asset associations, cross-site quantity transfers with batch-tracked stock inheritance, and site/customer-scoped RBAC enforcement; implemented a state-machine validation layer — resolving 17+ high-priority customer support tickets.",
  "Drove system design for a fault-tolerant, distributed, multi-tenant SaaS serving 100,000+ enterprise customers across 90+ countries — service decomposition, REST API contracts, RBAC with cascade-delete, and MSP multi-tenancy handling using Gang-of-Four patterns and SOLID principles.",
  "Built a developer productivity tool cutting QA cycle from 3 hours to 10 minutes (94% reduction) — in-browser REST API validation + automated regression testing with OAuth 2.0; integrated with CI/CD pipelines via GitHub Actions.",
  "Identified and remediated critical security vulnerabilities — XSS, broken access control, HTTP session flaws — applying OWASP Top-10 guidelines in collaboration with the internal security team.",
  "Resolved 1,200+ production incidents in a distributed SaaS environment using custom ORM, optimised MySQL queries, and index tuning; cut resolution time by 60% and improved SLA compliance across 90+ countries.",
  "Mentored 2–3 junior engineers through code reviews, system design walkthroughs, and onboarding documentation; established code quality standards and accelerated new-hire ramp-up.",
];

const NAV = ["home", "about", "experience", "projects", "skills", "stats", "contact"];
const ROLES = ["Full Stack Developer", "Backend Engineer", "Java Specialist", "SaaS Builder"];

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      let current = "home";
      for (const id of NAV) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const role = ROLES[roleIdx];
    let t;
    if (typing) {
      if (displayed.length < role.length) {
        t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80);
      } else {
        t = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
      } else {
        setRoleIdx((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(t);
  }, [displayed, typing, roleIdx]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #07070f; color: #EDEDFF; font-family: 'DM Sans', sans-serif; line-height: 1.7; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #07070f; }
        ::-webkit-scrollbar-thumb { background: #7C3AED; border-radius: 2px; }

        .nav-btn { font-family: 'DM Sans', sans-serif; font-size: 13px; letter-spacing: 0.03em; color: #7070a0; cursor: pointer; padding: 6px 14px; border-radius: 8px; border: none; background: none; transition: all 0.2s; text-transform: capitalize; }
        .nav-btn:hover { color: #EDEDFF; background: rgba(139,92,246,0.1); }
        .nav-btn.on { color: #A78BFA; }

        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 8px; background: none; border: none; }
        .hamburger span { width: 22px; height: 2px; background: #EDEDFF; border-radius: 2px; transition: all 0.3s; display: block; }

        .mobile-menu { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(7,7,15,0.97); z-index: 190; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
        .mobile-menu.open { display: flex; }
        .mobile-nav-btn { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 700; color: #7070a0; background: none; border: none; cursor: pointer; padding: 12px 24px; text-transform: capitalize; transition: color 0.2s; }
        .mobile-nav-btn:hover, .mobile-nav-btn.on { color: #A78BFA; }
        .close-btn { position: absolute; top: 20px; right: 24px; background: none; border: none; color: #7070a0; font-size: 28px; cursor: pointer; }

        .section { padding: 110px 0; }
        .container { max-width: 860px; margin: 0 auto; padding: 0 2rem; }
        .label { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #7C3AED; margin-bottom: 10px; font-family: 'DM Sans', sans-serif; }
        .heading { font-family: 'Syne', sans-serif; font-size: clamp(24px, 3.5vw, 38px); font-weight: 700; color: #EDEDFF; line-height: 1.2; margin-bottom: 52px; }
        .grad { background: linear-gradient(130deg, #C4B5FD 0%, #8B5CF6 55%, #6D28D9 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .card { background: #111120; border: 1px solid rgba(124,58,237,0.14); border-radius: 18px; padding: 28px 32px; transition: border-color 0.3s, transform 0.3s; }
        .card:hover { border-color: rgba(139,92,246,0.38); transform: translateY(-3px); }
        .tag { display: inline-block; font-size: 12px; padding: 4px 11px; border-radius: 7px; background: rgba(124,58,237,0.1); color: #A78BFA; border: 1px solid rgba(124,58,237,0.2); margin: 3px; }
        .btn-p { display: inline-flex; align-items: center; gap: 8px; padding: 12px 26px; background: #6D28D9; color: #F0EDFF; border: none; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; text-decoration: none; }
        .btn-p:hover { background: #7C3AED; transform: translateY(-2px); }
        .btn-s { display: inline-flex; align-items: center; gap: 8px; padding: 12px 26px; background: transparent; color: #A78BFA; border: 1px solid rgba(139,92,246,0.35); border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; text-decoration: none; }
        .btn-s:hover { background: rgba(139,92,246,0.08); transform: translateY(-2px); }
        .cursor { display: inline-block; width: 2px; height: 0.9em; background: #8B5CF6; margin-left: 3px; vertical-align: text-bottom; animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }
        .glow { position: absolute; border-radius: 50%; pointer-events: none; background: radial-gradient(circle, rgba(109,40,217,0.13) 0%, transparent 68%); }
        .stat { background: rgba(109,40,217,0.07); border: 1px solid rgba(109,40,217,0.16); border-radius: 12px; padding: 18px 16px; text-align: center; }
        .soc { display: flex; align-items: center; gap: 14px; padding: 18px 22px; background: #111120; border: 1px solid rgba(124,58,237,0.14); border-radius: 12px; color: #EDEDFF; text-decoration: none; transition: all 0.25s; }
        .soc:hover { border-color: rgba(139,92,246,0.45); background: rgba(109,40,217,0.07); transform: translateX(5px); }
        .soc-icon { width: 40px; height: 40px; border-radius: 10px; background: rgba(109,40,217,0.12); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .grp-title { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #4a4a6e; margin-bottom: 10px; font-family: 'DM Sans', sans-serif; }
        .tl-dot { position: absolute; left: -5px; top: 9px; width: 10px; height: 10px; border-radius: 50%; background: #8B5CF6; box-shadow: 0 0 10px rgba(139,92,246,0.55); }
        .tl-line { position: absolute; left: 0; top: 18px; bottom: 0; width: 1px; background: linear-gradient(to bottom, rgba(139,92,246,0.5), transparent); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .fu { animation: fadeUp 0.55s ease both; }
        .d1 { animation-delay: 0.1s; } .d2 { animation-delay: 0.22s; } .d3 { animation-delay: 0.34s; } .d4 { animation-delay: 0.46s; }

        .about-grid { display: grid; grid-template-columns: 220px 1fr; gap: 56px; align-items: start; }
        .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 28px 48px; }
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        .stat-cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .nav-desktop { display: flex; gap: 2px; }

        @media (max-width: 768px) {
          .section { padding: 80px 0; }
          .nav-desktop { display: none; }
          .hamburger { display: flex; }
          .about-grid { grid-template-columns: 1fr; gap: 32px; }
          .about-grid > div:first-child { display: flex; justify-content: center; }
          .skills-grid { grid-template-columns: 1fr; gap: 24px; }
          .stats-grid { grid-template-columns: repeat(3, 1fr); gap: 8px; }
          .stat-cards-grid { grid-template-columns: 1fr; gap: 12px; }
          .card { padding: 20px; }
          .hero-btns { flex-direction: column; }
          .hero-btns .btn-p, .hero-btns .btn-s { width: 100%; justify-content: center; }
        }

        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px", background: scrolled ? "rgba(7,7,15,0.88)" : "transparent", backdropFilter: scrolled ? "blur(18px)" : "none", borderBottom: scrolled ? "1px solid rgba(109,40,217,0.12)" : "none", transition: "all 0.3s" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 19, color: "#EDEDFF" }}>
          <span className="grad">S</span>hrinath<span className="grad">.</span>
        </div>
        <div className="nav-desktop">
          {NAV.map(s => (
            <button key={s} className={`nav-btn ${active === s ? "on" : ""}`} onClick={() => scrollTo(s)}>{s}</button>
          ))}
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button>
        {NAV.map(s => (
          <button key={s} className={`mobile-nav-btn ${active === s ? "on" : ""}`} onClick={() => scrollTo(s)}>{s}</button>
        ))}
      </div>

      {/* ── HERO ── */}
      <section id="home" className="section" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div className="glow" style={{ width: 700, height: 700, top: -200, right: -250 }} />
        <div className="glow" style={{ width: 400, height: 400, bottom: -100, left: -80, opacity: 0.5 }} />
        <div className="container">
          <p className="label fu">Open to Backend & Full Stack SWE roles</p>
          <h1 className="fu d1" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(38px, 7.5vw, 84px)", lineHeight: 1.04, marginBottom: 18, color: "#EDEDFF" }}>
            Hi, I'm<br /><span className="grad">Shrinath S</span>
          </h1>
          <div className="fu d2" style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(16px, 2.8vw, 28px)", color: "#5a5a7a", marginBottom: 22, minHeight: 36 }}>
            <span style={{ color: "#A78BFA" }}>{displayed}</span><span className="cursor" />
          </div>
          <p className="fu d3" style={{ fontSize: 15, color: "#7070a0", maxWidth: 500, marginBottom: 40, lineHeight: 1.8 }}>
            Full Stack Developer with 3+ years building fault-tolerant, multi-tenant enterprise SaaS at Zoho — serving&nbsp;<strong style={{ color: "#C4B5FD" }}>100,000+ customers</strong> across 90+ countries.
          </p>
          <div className="fu d4 hero-btns" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button className="btn-p" onClick={() => scrollTo("projects")}>View Work</button>
            <button className="btn-s" onClick={() => scrollTo("contact")}>Get In Touch</button>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section" style={{ background: "rgba(11,11,22,0.7)" }}>
        <div className="container">
          <p className="label">About Me</p>
          <h2 className="heading">Building systems that scale.</h2>
          <div className="about-grid">
            <div>
              <img src="/photo.jpg" alt="Shrinath S" style={{ width: 200, height: 200, objectFit: "cover", objectPosition: "center top", borderRadius: 20, border: "1.5px solid rgba(139,92,246,0.3)", display: "block" }} />
            </div>
            <div>
              <p style={{ color: "#C0C0D8", fontSize: 15, lineHeight: 1.85, marginBottom: 18 }}>
                I'm a Full Stack Developer at <strong style={{ color: "#A78BFA" }}>Zoho Corporation</strong>, where I architect and ship production features for a distributed, multi-tenant SaaS platform used by enterprise customers worldwide.
              </p>
              <p style={{ color: "#7070a0", fontSize: 14, lineHeight: 1.85, marginBottom: 34 }}>
                I specialise in backend systems, REST API design, RBAC, and security-first engineering. Outside work, I've solved 1,000+ DSA problems and actively mentor junior engineers on system design and algorithms. Actively targeting Backend and Full Stack SWE roles at FAANG and top-tier tech companies.
              </p>
              <div className="stats-grid">
                {[["100K+", "Customers Served"], ["1,200+", "Incidents Resolved"], ["94%", "QA Time Saved"]].map(([n, l]) => (
                  <div key={l} className="stat">
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: "#A78BFA", marginBottom: 4 }}>{n}</div>
                    <div style={{ fontSize: 11, color: "#7070a0", lineHeight: 1.4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="section">
        <div className="container">
          <p className="label">Work History</p>
          <h2 className="heading">Where I've shipped things.</h2>
          <div style={{ position: "relative", paddingLeft: 28 }}>
            <div className="tl-dot" />
            <div className="tl-line" />
            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: "#EDEDFF", marginBottom: 4 }}>Zoho Corporation</div>
                  <div style={{ color: "#8B5CF6", fontSize: 14, fontWeight: 500 }}>Full Stack Developer</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 13, color: "#7070a0" }}>Jan 2023 — Present</div>
                  <div style={{ fontSize: 12, color: "#4a4a6e", marginTop: 2 }}>Chennai, India</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {bullets.map((b, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#7C3AED", flexShrink: 0, marginTop: 9 }} />
                    <p style={{ fontSize: 13.5, color: "#9090B4", lineHeight: 1.75 }}>{b}</p>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 0 }}>
                {["Java", "Spring Boot", "React", "MySQL", "REST APIs", "Microservices", "RBAC", "CI/CD", "OWASP", "TDD"].map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="section" style={{ background: "rgba(11,11,22,0.7)" }}>
        <div className="container">
          <p className="label">Work</p>
          <h2 className="heading">Things I've built.</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div className="card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(109,40,217,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
                <div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: "#EDEDFF", marginBottom: 5 }}>Know-How</h3>
                  <p style={{ fontSize: 12, color: "#7070a0" }}>Full-Stack Multilingual Knowledge Platform</p>
                </div>
                <a href="https://github.com/Shrinath04/knowhow-springboot" target="_blank" rel="noopener noreferrer" className="btn-s" style={{ fontSize: 12, padding: "7px 16px" }}>GitHub →</a>
              </div>
              <p style={{ color: "#9090B4", fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>
                Cloud-ready, full-stack multilingual platform built with Spring Boot and React/TypeScript. Features JWT auth, real-time translation for 16 regional languages via LLM-powered APIs, a multi-tenancy-ready schema with query optimisation, and Generative AI integration for context-aware search.
              </p>
              <div>
                {["Spring Boot", "React", "TypeScript", "MySQL", "Docker", "JWT", "REST APIs", "LLM APIs", "Generative AI", "Multi-tenancy"].map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
            <div className="card" style={{ opacity: 0.5, borderStyle: "dashed", borderColor: "rgba(109,40,217,0.2)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(109,40,217,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
                </div>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, color: "#7070a0", fontSize: 15 }}>New project coming soon</div>
                  <div style={{ fontSize: 12, color: "#4a4a6e" }}>Currently in development</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="section">
        <div className="container">
          <p className="label">Expertise</p>
          <h2 className="heading">My technical stack.</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <div className="grp-title">{group}</div>
                <div>{items.map(s => <span key={s} className="tag">{s}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section id="stats" className="section" style={{ background: "rgba(11,11,22,0.7)" }}>
        <div className="container">
          <p className="label">Coding Activity</p>
          <h2 className="heading">1,000+ problems and counting.</h2>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <div style={{ width: "100%", maxWidth: 680, borderRadius: 18, overflow: "hidden", border: "1px solid rgba(124,58,237,0.18)", background: "#111120" }}>
              <img
                src="https://leetcard.jacoblin.com/shrinath04?theme=dark&font=DM_Sans&ext=heatmap&border=0&radius=0&width=680&backgroundColor=111120&textColor=EDEDFF&primaryColor=8B5CF6&secondaryColor=4C1D95"
                alt="LeetCode stats for shrinath04"
                style={{ width: "100%", display: "block" }}
                onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
              />
              <div style={{ display: "none", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, gap: 10 }}>
                <div style={{ fontSize: 14, color: "#7070a0" }}>Live stats unavailable</div>
                <a href="https://leetcode.com/shrinath04" target="_blank" rel="noopener noreferrer" className="btn-p">LeetCode Profile →</a>
              </div>
            </div>
          </div>
          <div className="stat-cards-grid">
            {[
              { n: "1,000+", label: "Problems Solved", sub: "LeetCode · GFG · HackerRank", color: "#A78BFA", links: [{ label: "LeetCode", href: "https://leetcode.com/shrinath04" }, { label: "GFG", href: "https://www.geeksforgeeks.org/profile/shrinathsrinivasan" }] },
              { n: "Top 10", label: "University Rank", sub: "190+ students · Anna University IT", color: "#7C3AED", links: [] },
              { n: "C++", label: "Primary Language", sub: "All competitive submissions", color: "#6D28D9", links: [] },
            ].map(({ n, label, sub, color, links }) => (
              <div key={label} className="card" style={{ padding: "22px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 30, color }}>{n}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#EDEDFF", marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 11, color: "#7070a0", lineHeight: 1.5 }}>{sub}</div>
                </div>
                {links.length > 0 && (
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                    {links.map(({ label: ll, href }) => (
                      <a key={ll} href={href} target="_blank" rel="noopener noreferrer" className="btn-s" style={{ fontSize: 11, padding: "4px 12px" }}>{ll} →</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="section" style={{ background: "rgba(11,11,22,0.7)" }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <p className="label">Contact</p>
          <h2 className="heading">Let's build something great.</h2>
          <p style={{ color: "#7070a0", fontSize: 15, lineHeight: 1.8, marginBottom: 40 }}>
            I'm actively looking for Backend and Full Stack SWE roles at top-tier tech companies. Whether you have a role in mind or just want to connect — reach out.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { href: "mailto:shrinathsrinivasan@gmail.com", label: "Email", sub: "shrinathsrinivasan@gmail.com", icon: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>) },
              { href: "https://linkedin.com/in/Shrinath04", label: "LinkedIn", sub: "linkedin.com/in/Shrinath04", icon: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>) },
              { href: "https://github.com/shrinath04", label: "GitHub", sub: "github.com/shrinath04", icon: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>) },
              { href: "https://www.geeksforgeeks.org/profile/shrinathsrinivasan", label: "GeeksForGeeks", sub: "geeksforgeeks.org/profile/shrinathsrinivasan", icon: (<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="12" rx="10" ry="10"/><path d="M2 12h5m15 0h-5"/><path d="M7 12a5 5 0 0 1 5-5m0 0a5 5 0 0 1 5 5"/></svg>) },
            ].map(({ href, label, sub, icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="soc">
                <div className="soc-icon">{icon}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "#EDEDFF" }}>{label}</div>
                  <div style={{ fontSize: 12, color: "#7070a0" }}>{sub}</div>
                </div>
                <div style={{ marginLeft: "auto", color: "#4a4a6e", fontSize: 16 }}>→</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "28px 24px", borderTop: "1px solid rgba(109,40,217,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16, color: "#EDEDFF" }}>
          <span className="grad">S</span>hrinath<span className="grad">.</span>
        </div>
        <div style={{ fontSize: 12, color: "#4a4a6e" }}>Built with React · Open to FAANG & Big Tech roles</div>
      </footer>
    </>
  );
}
