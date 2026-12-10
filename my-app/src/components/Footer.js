import React from 'react';
import "../App.css";

const Footer = () => (
  <footer className="site-foot">
    <div className="shell">
      <span>© {new Date().getFullYear()} Nam Kong Victor Lee · B.Sc. Physics &amp; CS, CUHK</span>
      <span>
        <a href="mailto:victorlee1338@gmail.com">victorlee1338@gmail.com</a>
        {" · "}
        <a href="https://github.com/victor1338/portfolio" target="_blank" rel="noreferrer">
          Source on GitHub
        </a>
      </span>
    </div>
  </footer>
);

export default Footer;
