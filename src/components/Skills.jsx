import React, { useState } from 'react';

export default function Skills({ skillGroups }) {
  const [selectedGroup, setSelectedGroup] = useState('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedGroup);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">Core Stack &amp; Engineering Foundations</h2>
          <p className="section-subtitle">
            Every skill listed directly from my resume — covering Java backend engineering,
            React.js &amp; ES6+ frontend development, REST APIs, relational databases, and OOP.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter technical skills">
          <button
            type="button"
            className={`filter-pill ${selectedGroup === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedGroup('all')}
          >
            All Categories
          </button>
          {skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              className={`filter-pill ${selectedGroup === group.id ? 'active' : ''}`}
              onClick={() => setSelectedGroup(group.id)}
            >
              {group.title}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => (
            <article key={group.id} className="skill-card">
              <div className="skill-card-head">
                <h3 className="skill-card-title">{group.title}</h3>
                <span className="skill-count">{group.items.length}</span>
              </div>
              <p className="skill-card-desc">{group.description}</p>
              <ul className="tag-list">
                {group.items.map((skill) => (
                  <li key={`${group.id}-${skill}`} className="skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
