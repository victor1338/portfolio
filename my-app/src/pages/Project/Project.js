import React from 'react';
import { Link } from 'react-router-dom';
import "../../App.css";

const Projects = () => (
  <section className="page">
    <div className="shell">
      <h1 className="page-title">Selected work</h1>
      <p className="page-intro">
        Three demos, each wired to a live API or model. They are meant to be
        used — open one and poke at it.
      </p>

      <div className="work-list">
        <Link to="/Project/Mtg" className="work-row">
          <div>
            <h3>Search for a MTG card</h3>
            <p className="desc">
              Type-ahead card lookup built on the Scryfall API — autocomplete,
              full oracle text and artwork, plus a random card on arrival.
            </p>
            <div className="chips">
              <span className="chip">Scryfall API</span>
              <span className="chip">autocomplete</span>
              <span className="chip">React</span>
            </div>
          </div>
          <span className="work-open">Open demo</span>
        </Link>

        <Link to="/Digit" className="work-row">
          <div>
            <h3>Digit recognition</h3>
            <p className="desc">
              A trained neural network that reads digits drawn on a canvas and
              returns a prediction with its confidence.
            </p>
            <div className="chips">
              <span className="chip">neural network</span>
              <span className="chip">canvas input</span>
              <span className="chip">REST backend</span>
            </div>
          </div>
          <span className="work-open">Open demo</span>
        </Link>

        <Link to="/Curd" className="work-row">
          <div>
            <h3>CRUD comment board</h3>
            <p className="desc">
              A guestbook used to prove a backend end to end: create, read,
              update and delete comments through the API.
            </p>
            <div className="chips">
              <span className="chip">CRUD</span>
              <span className="chip">REST backend</span>
              <span className="chip">routing</span>
            </div>
          </div>
          <span className="work-open">Open demo</span>
        </Link>

        <div className="work-row soon">
          <div>
            <h3>Next experiment</h3>
            <p className="desc">Something new is on the bench — it lands here when it works.</p>
          </div>
          <span className="work-open">In the queue</span>
        </div>
      </div>
    </div>
  </section>
);

export default Projects;
