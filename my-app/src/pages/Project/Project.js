import React from 'react';
import { Link } from 'react-router-dom';
import "../../App.css";

const Projects = () => (
  <section className="page">
    <div className="shell">
      <h1 className="page-title">Selected work</h1>
      <p className="page-intro">
        Professional delivery at Kinetix Systems, and the personal demos that
        keep my hands in the details.
      </p>

      <div className="work-section">
        <h2>Professional</h2>
        <div className="work-list">
          <div className="work-row">
            <div>
              <h3>Enterprise AI platform</h3>
              <p className="desc">
                Linux-based vLLM serving stack (dev, UAT and production on
                NVIDIA GPU hosts) for a client platform combining multi-model
                inference, document RAG and an AI chatbot — including design
                and testing of its natural-language-to-SQL workflows.
              </p>
              <div className="chips">
                <span className="chip">vLLM</span>
                <span className="chip">RHEL</span>
                <span className="chip">FastAPI</span>
                <span className="chip">Oracle</span>
                <span className="chip">RAG</span>
                <span className="chip">NL-to-SQL</span>
              </div>
            </div>
            <span className="work-meta">Kinetix · 2025 —</span>
          </div>

          <div className="work-row">
            <div>
              <h3>Invoice extraction &amp; approval automation</h3>
              <p className="desc">
                Built solo: a Power Automate cloud workflow that pairs AI
                invoice extraction with conditional approval routing into a
                SharePoint list — designed, shipped and tested in live use.
              </p>
              <div className="chips">
                <span className="chip">Power Automate</span>
                <span className="chip">SharePoint</span>
                <span className="chip">GenAI</span>
              </div>
            </div>
            <span className="work-meta">Kinetix · 2025</span>
          </div>

          <div className="work-row">
            <div>
              <h3>Bank statement extraction</h3>
              <p className="desc">
                Proof of concept turning scanned statements into
                machine-readable transactions with PaddleOCR plus
                vision-language models, served through a Gradio interface and
                containerised with Docker.
              </p>
              <div className="chips">
                <span className="chip">PaddleOCR</span>
                <span className="chip">VLM</span>
                <span className="chip">Gradio</span>
                <span className="chip">Docker</span>
              </div>
            </div>
            <span className="work-meta">Kinetix · 2025</span>
          </div>

          <div className="work-row">
            <div>
              <h3>Issue-log RAG chatbot</h3>
              <p className="desc">
                A Dify-based assistant that retrieves and summarises issue and
                log records held in a database.
              </p>
              <div className="chips">
                <span className="chip">Dify</span>
                <span className="chip">RAG</span>
              </div>
            </div>
            <span className="work-meta">Kinetix · 2025</span>
          </div>

          <div className="work-row">
            <div>
              <h3>Customer rewards platform</h3>
              <p className="desc">
                As IT analyst: requirements, vendor coordination and user
                testing for a bank customer campaign and rewards system.
              </p>
              <div className="chips">
                <span className="chip">business analysis</span>
                <span className="chip">vendor integration</span>
              </div>
            </div>
            <span className="work-meta">Bank of China · 2024 — 2025</span>
          </div>
        </div>
      </div>

      <div className="work-section">
        <h2>Personal demos</h2>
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

          <Link to="/Chat" className="work-row">
            <div>
              <h3>V-bot — demo chatbot</h3>
              <p className="desc">
                A chat assistant running over the free, keyless Pollinations
                text API — my prompt, their model. It is rate-limited by the
                free tier; pauses are the limit, not a bug.
              </p>
              <div className="chips">
                <span className="chip">Pollinations API</span>
                <span className="chip">chat completion</span>
                <span className="chip">rate-limited</span>
              </div>
            </div>
            <span className="work-open">Open demo</span>
          </Link>

          <Link to="/Curd" className="work-row">
            <div>
              <h3>CRUD comment board</h3>
              <p className="desc">
                Create, read, update and delete in the browser: a full CRUD
                cycle on a local store, with no backend to hide behind.
              </p>
              <div className="chips">
                <span className="chip">CRUD</span>
                <span className="chip">localStorage</span>
                <span className="chip">routing</span>
              </div>
            </div>
            <span className="work-open">Open demo</span>
          </Link>

          <div className="work-row soon">
            <div>
              <h3>MCP servers &amp; next experiments</h3>
              <p className="desc">
                Personal Model Context Protocol server work — a demo surface
                lands here when it is worth clicking.
              </p>
            </div>
            <span className="work-open">In the queue</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Projects;
