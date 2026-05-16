import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <p className="section-label">05. Contact</p>
        <h2 className="section-title">Let&apos;s Connect</h2>
        <p style={{ color: 'var(--light)', marginBottom: '2.5rem', maxWidth: 520 }}>
          I&apos;m open to internships, collaborations, and full-time opportunities. Feel free to reach out!
        </p>
        <div className="contact-wrapper">
          <div className="contact-info">
            <a href="mailto:harishsiddaraju.2005@gmail.com" className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <div className="contact-label">Email</div>
                <div className="contact-value">harishsiddaraju.2005@gmail.com</div>
              </div>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact-item">
              <div className="contact-icon">💼</div>
              <div>
                <div className="contact-label">LinkedIn</div>
                <div className="contact-value">linkedin.com/in/harish-s</div>
              </div>
            </a>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <div className="contact-label">Location</div>
                <div className="contact-value">Mandya, Karnataka, India</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🎓</div>
              <div>
                <div className="contact-label">Education</div>
                <div className="contact-value">PES College of Engineering (2023–2027)</div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={5} placeholder="Let's work together..." required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              {sent ? '✅ Message Sent!' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
