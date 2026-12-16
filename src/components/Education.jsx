import React from 'react';
import { AwardIcon } from './Icons';

export default function Education({ education, certifications }) {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
          <p className="section-subtitle">
            Academic progression from secondary schooling to B.Tech in Electronics and
            Communication Engineering, alongside hands-on internship certifications.
          </p>
        </div>

        <div className="credentials-grid">
          <div>
            <div className="timeline">
              {education.map((edu) => (
                <article key={edu.degree} className="timeline-item">
                  <div className="timeline-top">
                    <span className="timeline-period">{edu.period}</span>
                    <span className="timeline-score">{edu.score}</span>
                  </div>
                  <h3 className="timeline-degree">{edu.degree}</h3>
                  <p className="timeline-school">{edu.institution}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="certs-stack">
            {certifications.map((cert) => (
              <article key={cert.title} className="cert-card">
                <div className="cert-icon">
                  <AwardIcon size={18} />
                </div>
                <div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-focus">{cert.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
