import React, { useState } from 'react';
import { CheckIcon, CopyIcon, ExternalLinkIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons';

export default function Contact({ contact }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus({ type: 'error', text: `Copy unavailable. Email directly at ${contact.email}` });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      text: 'Opening your email client with your message pre-filled.',
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s Build Together</h2>
          <p className="section-subtitle">
            Looking for a Java Full Stack Developer or React.js engineer? Reach out directly via
            email, phone, LinkedIn, or GitHub.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-card-left">
                <div className="cert-icon">
                  <MailIcon size={18} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <a href={`mailto:${contact.email}`} className="contact-value">
                    {contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="contact-card">
              <div className="contact-card-left">
                <div className="cert-icon">
                  <PhoneIcon size={18} />
                </div>
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">{contact.phone}</div>
                </div>
              </div>
              <ExternalLinkIcon size={16} />
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-card-left">
                <div className="cert-icon">
                  <LinkedInIcon size={18} />
                </div>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">linkedin.com/in/gurilikithsairam</div>
                </div>
              </div>
              <ExternalLinkIcon size={16} />
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-card-left">
                <div className="cert-icon">
                  <GitHubIcon size={18} />
                </div>
                <div>
                  <div className="contact-label">GitHub</div>
                  <div className="contact-value">github.com/LIKITH-AFK</div>
                </div>
              </div>
              <ExternalLinkIcon size={16} />
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Jane Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="jane@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder="Tell me about the role or project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {status.text && (
              <div className={`form-feedback ${status.type}`} role="status">
                {status.text}
              </div>
            )}

            <button type="submit" className="btn btn-primary">
              <MailIcon size={16} />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
