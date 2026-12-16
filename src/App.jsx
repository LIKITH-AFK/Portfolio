import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import {
  enrichProjectsWithGitHub,
  fetchGitHubRepos,
  fetchPortfolioData,
} from './services/api';

const THEME_STORAGE_KEY = 'likith-portfolio-theme';

export default function App() {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [githubRepos, setGithubRepos] = useState([]);
  const [githubStatus, setGithubStatus] = useState('loading');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    let isMounted = true;

    async function loadPortfolio() {
      try {
        const data = await fetchPortfolioData();
        if (!isMounted) return;
        setPortfolio(data);
        setLoading(false);

        try {
          const repos = await fetchGitHubRepos(data.profile.contact.githubUsername);
          if (!isMounted) return;
          setGithubRepos(repos);
          setGithubStatus('success');
          setPortfolio((prev) =>
            prev
              ? {
                  ...prev,
                  projects: enrichProjectsWithGitHub(prev.projects, repos),
                }
              : prev
          );
        } catch {
          if (isMounted) {
            setGithubStatus('error');
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Unable to load portfolio.');
          setLoading(false);
        }
      }
    }

    loadPortfolio();

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  if (loading) {
    return (
      <div className="status-screen">
        <p className="section-subtitle">Loading portfolio...</p>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="status-screen">
        <div>
          <h1 className="section-title">Portfolio Unavailable</h1>
          <p className="section-subtitle">{error || 'Missing portfolio data.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-aura" aria-hidden="true" />

      <Header profile={portfolio.profile} theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero profile={portfolio.profile} />
        <Skills skillGroups={portfolio.skillGroups} />
        <Projects
          projects={portfolio.projects}
          githubRepos={githubRepos}
          githubStatus={githubStatus}
          githubUrl={portfolio.profile.contact.github}
        />
        <Education
          education={portfolio.education}
          certifications={portfolio.certifications}
        />
        <Contact contact={portfolio.profile.contact} />
      </main>

      <Footer name={portfolio.profile.name} />
    </div>
  );
}
