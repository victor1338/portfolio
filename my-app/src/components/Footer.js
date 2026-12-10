import React from 'react';
import "../App.css";

const Footer = () => (
  <footer className="site-foot">
    <div className="shell">
      <span>© {new Date().getFullYear()} Victor Lee · CUHK</span>
      <a href="https://github.com/victor1338/portfolio" target="_blank" rel="noreferrer">
        Source on GitHub
      </a>
    </div>
  </footer>
);

export default Footer;
