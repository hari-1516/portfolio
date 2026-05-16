const experiences = [
  {
    role: 'AI / Machine Learning Intern',
    company: 'Employbility.life & Federation University, Melbourne (Remote)',
    date: 'Aug 2025 – Present',
    points: [
      'Working on Xpro AI cancer prediction project using machine learning pipelines.',
      'Gaining practical exposure to penetration testing workflows and security concepts.',
    ],
  },
  {
    role: 'Frontend & Full-Stack Intern',
    company: 'ExcelR – College-Supported Internship Program, Mandya',
    date: 'Apr – May 2025',
    points: [
      'Completed structured training in React.js, Node.js, Express, MongoDB and API integration.',
      'Built a stock tracker app with real-time data, watchlist feature, and dark/light mode.',
      'Improved usability through optimized React hooks and efficient API handling.',
    ],
  },
];

const certs = [
  { icon: '🐍', name: 'Python Programming', issuer: 'Infosys Springboard', date: 'Jan 2024' },
  { icon: '⚛️', name: 'Front End Development', issuer: 'ExcelR', date: 'May 2025' },
  { icon: '🖥️', name: 'Back End Development', issuer: 'ExcelR', date: 'May 2025' },
];

export default function Experience() {
  return (
    <section className="section" id="experience" style={{ background: 'linear-gradient(180deg, transparent, rgba(99,102,241,0.03), transparent)' }}>
      <div className="container">
        <p className="section-label">04. Experience</p>
        <h2 className="section-title">Where I&apos;ve Worked</h2>
        <div className="exp-timeline">
          {experiences.map(e => (
            <div className="exp-card" key={e.role}>
              <div className="exp-header">
                <div>
                  <div className="exp-role">{e.role}</div>
                  <div className="exp-company">{e.company}</div>
                </div>
                <span className="exp-date">{e.date}</span>
              </div>
              <ul className="exp-points">
                {e.points.map(pt => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '3rem' }}>
          <p className="section-label" style={{ marginBottom: '1rem' }}>Certifications</p>
          <div className="cert-grid">
            {certs.map(c => (
              <div className="cert-card" key={c.name}>
                <span className="cert-icon">{c.icon}</span>
                <div>
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                  <div className="cert-date">{c.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '3rem' }}>
          <p className="section-label" style={{ marginBottom: '1rem' }}>Achievements</p>
          <div className="achieve-card">
            <div className="achieve-badge">🏆</div>
            <div>
              <div className="achieve-rank">Top 50 / 1000+ Participants</div>
              <div className="achieve-event">The Great Bengaluru Hackathon 2025</div>
              <div className="achieve-desc">Shortlisted in the top 50 for the Namma Yatri UX challenge, competing against 1000+ participants from across Karnataka.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
