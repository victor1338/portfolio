import React from 'react';
import { NavLink } from 'react-router-dom';
import "../App.css";

const Navbar_ = () => (
  <header className="site-head">
    <div className="shell">
      <NavLink to="/portfolio" className="wordmark">
        Victor Lee
      </NavLink>
      <nav className="site-nav" aria-label="Main">
        <NavLink to="/AboutMe">About</NavLink>
        <NavLink to="/Project">Work</NavLink>
        <a href="https://github.com/victor1338" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </nav>
    </div>
  </header>
);

export default Navbar_;
