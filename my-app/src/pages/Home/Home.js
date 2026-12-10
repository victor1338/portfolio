import React from 'react';
import { Link } from 'react-router-dom';
import "../../App.css";

const Home = () => (
  <section className="hero">
    <div className="shell hero-grid">
      <div>
        <p className="hero-kicker">backend · ai systems · hong kong</p>
        <h1>Victor Lee</h1>
        <p className="hero-lede">
          <strong>Systems that put AI to work.</strong> Python backends,
          model serving on Linux, and automation people actually use —
          plus a shelf of demos that really run. Try them.
        </p>
        <div className="hero-actions">
          <Link to="/Project" className="btn btn-primary">See the work</Link>
          <Link to="/AboutMe">About me</Link>
        </div>
      </div>
      <figure className="portrait" style={{ margin: 0 }}>
        <img alt="Victor Lee" src={require('../../image/VictorLee_image.JPG')} />
      </figure>
    </div>

    {/* the one orchestrated motion moment: the curve draws itself on load */}
    <div className="shell curve" aria-hidden="true">
      <svg viewBox="0 0 760 200" role="presentation">
        <line className="axis" x1="20" y1="180" x2="740" y2="180" />
        <text x="30" y="196">2024</text>
        <text x="676" y="196">today</text>
        <path
          className="path"
          d="M 40 172 C 120 168, 150 150, 210 148 S 320 152, 370 120 S 470 104, 520 78 S 640 58, 710 34"
        />
        <circle className="dot" cx="40"  cy="172" r="4.5" />
        <circle className="dot" cx="210" cy="148" r="4.5" />
        <circle className="dot" cx="370" cy="120" r="4.5" />
        <circle className="dot" cx="520" cy="78"  r="4.5" />
        <circle className="dot" cx="710" cy="34"  r="4.5" />
      </svg>
      <p className="curve-caption">fig. 1 — learning curve, still rising</p>
    </div>
  </section>
);

export default Home;
