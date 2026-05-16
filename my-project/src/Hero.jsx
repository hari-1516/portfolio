export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container">
        <div className="hero-content fade-up">
          <div className="hero-badge">
            <span className="dot" />
            Available for opportunities
          </div>
          <h1 className="hero-name">Harish S</h1>
          <p className="hero-title">&lt; Web Developer &amp; AI/ML Enthusiast /&gt;</p>
          <p className="hero-desc">
            CS undergraduate at PES College of Engineering, building intelligent systems
            and beautiful web experiences. Passionate about AI agents, automation, and real-world problem solving.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
              View Projects ↓
            </a>
            <a href="#contact" className="btn btn-outline" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Get In Touch
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">3+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat">
              <span className="stat-num">8.36</span>
              <span className="stat-label">CGPA</span>
            </div>
            <div className="stat">
              <span className="stat-num">Top 50</span>
              <span className="stat-label">Hackathon</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-ring">
            <img src="/profile.png" alt="Harish S" className="avatar-img" />
          </div>
          <div className="floating-chip chip-1">⚡ React.js</div>
          <div className="floating-chip chip-2">🤖 ML / AI</div>
          <div className="floating-chip chip-3">🐍 Python</div>
        </div>
      </div>
    </section>
  );
}
