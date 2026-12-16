import React, { useState } from 'react';
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from './Icons';

export default function Hero({ profile }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  return (
    <section id="about" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" />
            <span>{profile.badge}</span>
          </div>

          <h1 className="hero-title">{profile.name}</h1>
          <span className="hero-role">{profile.role}</span>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ExternalLinkIcon size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <MailIcon size={16} />
              <span>Get in Touch</span>
            </a>
            <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
              {copiedEmail ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
              <span>{copiedEmail ? 'Email Copied' : profile.contact.email}</span>
            </button>
          </div>

          <div className="hero-meta-links">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-chip"
            >
              <GitHubIcon size={15} />
              <span>github.com/LIKITH-AFK</span>
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-chip"
            >
              <LinkedInIcon size={15} />
              <span>linkedin.com/in/gurilikithsairam</span>
            </a>
            <a href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`} className="meta-chip">
              <PhoneIcon size={15} />
              <span>{profile.contact.phone}</span>
            </a>
          </div>
        </div>

        <aside className="inspector-card" aria-label="Developer Profile Summary">
          <div className="inspector-topbar">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="inspector-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                className={`inspector-tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'json'}
                className={`inspector-tab ${activeTab === 'json' ? 'active' : ''}`}
                onClick={() => setActiveTab('json')}
              >
                profile.json
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'java'}
                className={`inspector-tab ${activeTab === 'java' ? 'active' : ''}`}
                onClick={() => setActiveTab('java')}
              >
                Developer.java
              </button>
            </div>
          </div>

          <div className="inspector-body">
            {activeTab === 'overview' && (
              <div className="highlight-grid">
                {profile.highlights.map((item) => (
                  <div key={item.label} className="highlight-item">
                    <div className="highlight-label">{item.label}</div>
                    <div className="highlight-value">{item.value}</div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'json' && (
              <pre className="code-block">
                <code>
                  {'{\n'}
                  {'  '}<span className="code-key">"developer"</span>: <span className="code-str">"{profile.name}"</span>,{'\n'}
                  {'  '}<span className="code-key">"role"</span>: <span className="code-str">"{profile.role}"</span>,{'\n'}
                  {'  '}<span className="code-key">"backend"</span>: [<span className="code-str">"Java"</span>, <span className="code-str">"SpringBoot"</span>, <span className="code-str">"REST API"</span>],{'\n'}
                  {'  '}<span className="code-key">"frontend"</span>: [<span className="code-str">"React.js"</span>, <span className="code-str">"ES6+"</span>, <span className="code-str">"HTML5"</span>, <span className="code-str">"CSS3"</span>],{'\n'}
                  {'  '}<span className="code-key">"databases"</span>: [<span className="code-str">"MySQL"</span>, <span className="code-str">"Supabase(PostgreSQL)"</span>]{'\n'}
                  {'}'}
                </code>
              </pre>
            )}

            {activeTab === 'java' && (
              <pre className="code-block">
                <code>
                  <span className="code-kw">public class</span> Developer {'{\n'}
                  {'  '}String name = <span className="code-str">"{profile.name}"</span>;{'\n'}
                  {'  '}String degree = <span className="code-str">"B.Tech ECE (2025)"</span>;{'\n'}
                  {'  '}<span className="code-kw">double</span> cgpa = 7.97;{'\n\n'}
                  {'  '}<span className="code-kw">public</span> String[] coreConcepts() {'{\n'}
                  {'    '}<span className="code-kw">return new</span> String[] {'{\n'}
                  {'      '}<span className="code-str">"OOP"</span>, <span className="code-str">"Collections Framework"</span>,{'\n'}
                  {'      '}<span className="code-str">"Exception Handling"</span>, <span className="code-str">"Interfaces"</span>{'\n'}
                  {'    }'};{'\n'}
                  {'  }'}{'\n'}
                  {'}'}
                </code>
              </pre>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
