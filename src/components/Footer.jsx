import React from 'react';

export default function Footer({ name }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; {year} {name}. Built exclusively with React.js, JavaScript (ES6+), HTML5, CSS3,
          JSON &amp; Fetch API.
        </p>
        <a href="#about" className="nav-link">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
