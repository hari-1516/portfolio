const projects = [
  {
    icon: '📈',
    title: 'Stock Tracker with Sentiment Analysis',
    date: 'May 2025',
    desc: 'Real-time stock tracking app with API-based live prices and sentiment analysis on news.',
    stack: ['React.js', 'Financial API', 'Sentiment AI'],
    highlights: [
      'API-based real-time stock prices',
      'News sentiment analysis integration',
      'Keyword search & watchlist feature',
      'Dark/light mode, optimized React hooks',
    ],
  },
  {
    icon: '📚',
    title: 'CS Journals Database Management System',
    date: '2024',
    desc: 'A comprehensive web-based DBMS for Computer Science academic journals with smart filtering and admin controls.',
    stack: ['HTML', 'CSS', 'Flask', 'MySQL', 'SQL Workbench'],
    highlights: [
      'Filter by quality, payment status & indexing (Scopus, WoS)',
      'Built-in chatbot for journal queries',
      'Bookmarking system for researchers',
      'Admin controls for journal management',
    ],
  },
  {
    icon: '🔢',
    title: 'Handwritten Digit Recognition',
    date: '2024',
    desc: 'ML/DL system trained on the MNIST dataset using multiple classifiers achieving high accuracy.',
    stack: ['Python', 'SVM', 'KNN', 'Random Forest', 'CNN'],
    highlights: [
      'Implemented SVM, KNN, Random Forest & CNN',
      'Trained & evaluated on MNIST dataset',
      'Comparative analysis across models',
      'High accuracy deep learning pipeline',
    ],
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <p className="section-label">03. Projects</p>
        <h2 className="section-title">What I&apos;ve Built</h2>
        <div className="projects-grid">
          {projects.map(p => (
            <div className="project-card" key={p.title}>
              <div className="project-header">
                <span className="project-icon">{p.icon}</span>
                <span className="project-date">{p.date}</span>
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-highlights">
                {p.highlights.map(h => (
                  <div className="highlight" key={h}>{h}</div>
                ))}
              </div>
              <div className="project-stack">
                {p.stack.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
