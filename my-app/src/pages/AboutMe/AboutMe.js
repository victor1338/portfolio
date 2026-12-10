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
            This is Victor — a programmer at Kinetix Systems, building the
            backends and pipelines that enterprise AI actually runs on.
          </p>

          <p>
            My day job is the unglamorous half of AI: serving large models on
            Linux (vLLM on RHEL, NVIDIA GPUs, dev through production),
            designing and testing natural-language-to-SQL and RAG chatbot
            workflows, and wiring approval automations into the tools a
            business already lives in — Power Automate, SharePoint, Oracle.
          </p>
          <p>
            Before that I spent a term as an IT analyst on a bank-side
            programme, translating between business users, developers and
            vendors while a rewards platform was designed, tested and shipped.
            It taught me that most "AI problems" are really interface and
            process problems.
          </p>
          <p>
            I came up through CUHK — a B.Sc. in Physics with a minor in
            Computer Science — and I keep the physicist's habit: build the
            smallest experiment that answers the question, then measure it.
            The demos on this site are that habit, on display: live APIs, a
            chat model you can poke, code you can click.
          </p>

          <aside className="bench">
            <h3>Currently exploring</h3>
            <ul>
              <li>Model Context Protocol servers</li>
              <li>RAG evaluation, beyond vibes</li>
              <li>
                <Link to="/Project">Work &amp; demos on this site</Link>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
