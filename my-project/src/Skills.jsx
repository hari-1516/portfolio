const skillSets = [
  {
    icon: '💻',
    cat: 'Languages',
    tags: ['C', 'C++', 'Python', 'JavaScript'],
  },
  {
    icon: '⚛️',
    cat: 'Frontend',
    tags: ['React.js', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    icon: '🗄️',
    cat: 'Backend & Database',
    tags: ['Flask', 'Node.js', 'Express', 'MySQL', 'MongoDB'],
  },
  {
    icon: '🤖',
    cat: 'AI / Machine Learning',
    tags: ['SVM', 'KNN', 'Random Forest', 'CNN', 'Deep Learning', 'OpenCV'],
  },
  {
    icon: '🛠️',
    cat: 'Tools & Platforms',
    tags: ['Git', 'GitHub', 'VS Code', 'SQL Workbench', 'FastAPI'],
  },
  {
    icon: '🌐',
    cat: 'Concepts',
    tags: ['REST APIs', 'DBMS', 'Sentiment Analysis', 'Facial Recognition', 'Pen Testing'],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills" style={{ background: 'linear-gradient(180deg, transparent, rgba(99,102,241,0.03), transparent)' }}>
      <div className="container">
        <p className="section-label">02. Skills</p>
        <h2 className="section-title">Technical Arsenal</h2>
        <div className="skills-grid">
          {skillSets.map(s => (
            <div className="skill-card" key={s.cat}>
              <div className="skill-icon">{s.icon}</div>
              <div className="skill-cat">{s.cat}</div>
              <div className="skill-tags">
                {s.tags.map(t => <span className="skill-tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
