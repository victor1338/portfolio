import React from 'react';
import { Link } from 'react-router-dom';
import "../../App.css";

function AboutMe() {
  return (
    <section className="page">
      <div className="shell about-grid">
        <h2>About</h2>
        <div className="prose">
          <p className="first">
            This is Victor — a graduate of The Chinese University of Hong Kong,
            at the very start of a data science journey.
          </p>
          <p>
            I came to the field through a simple curiosity: how does data
            change the way we understand the world? I am early in that
            answer, and I would rather learn by shipping than by waiting —
            so this site is a shelf of small, working experiments rather than
            a brochure.
          </p>
          <p>
            Each piece on the work page started as a question ("can a model
            read my handwriting?", "what does a real API feel like from the
            browser?") and ended as something you can click. That loop — ask,
            build, measure, repeat — is the part I want to do professionally.
          </p>

          <aside className="bench">
            <h3>On the bench right now</h3>
            <ul>
              <li><Link to="/Project/Mtg">MTG card search · Scryfall API</Link></li>
              <li><Link to="/Digit">Digit recognition · neural net</Link></li>
              <li><Link to="/Curd">Comment board · CRUD backend</Link></li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
