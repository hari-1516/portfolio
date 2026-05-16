export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <p className="section-label">01. About Me</p>
        <h2 className="section-title">Who I Am</h2>
        <div className="about-grid">
          <div>
            <div className="about-text">
              <p>
                I&apos;m a Computer Science undergraduate at PES College of Engineering, Mandya
                (CGPA: 8.36), passionate about building at the intersection of web development
                and artificial intelligence.
              </p>
              <p>
                Currently interning as an AI/ML intern at Employbility.life in collaboration
                with Federation University, Melbourne — working on AI-powered cancer prediction
                models and penetration testing workflows.
              </p>
              <p>
                I love crafting full-stack applications, training ML models, and exploring AI
                agents &amp; automation. When I&apos;m not coding, you&apos;ll find me watching cricket.
              </p>
            </div>
            <div className="about-info">
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">Mandya, Karnataka 🇮🇳</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">harishsiddaraju.2005@gmail.com</span>
              </div>
              <div className="info-item">
                <span className="info-label">Languages</span>
                <span className="info-value">English, Kannada, Tamil, Hindi</span>
              </div>
              <div className="info-item">
                <span className="info-label">Interests</span>
                <span className="info-value">AI Agents, ML, Cricket</span>
              </div>
            </div>
          </div>

          <div>
            <p className="section-label" style={{marginBottom:'1rem'}}>Education</p>
            <div className="edu-cards">
              <div className="edu-card">
                <p className="edu-year">2023 – 2027</p>
                <p className="edu-degree">B.E. in Computer Science</p>
                <p className="edu-school">PES College of Engineering, Mandya</p>
                <p className="edu-score">CGPA: 8.36 / 10</p>
              </div>
              <div className="edu-card">
                <p className="edu-year">2016 – 2023</p>
                <p className="edu-degree">PCMB (Class XII)</p>
                <p className="edu-school">Cauvery Public School, Mandya</p>
                <p className="edu-score">Score: 94%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
