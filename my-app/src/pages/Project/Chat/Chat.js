import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import "../../../App.css";

const API = "https://text.pollinations.ai/openai";
const SYSTEM = "You are 'V-bot', a friendly demo assistant embedded in the portfolio of Victor Lee, a Hong Kong programmer working on Python backends, AI model serving and business automation. Keep answers under 80 words, conversational, no markdown headings. If asked about Victor: he works at Kinetix Systems on enterprise AI platforms (vLLM, RAG, NL-to-SQL); this chat itself runs on the free Pollinations API.";

const DemoChat = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi — I'm V-bot, running on the free Pollinations API. Ask me anything about the demos here, or test my manners." },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current && endRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages, busy]);

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const history = [...messages, { role: 'user', text }];
    setMessages(history);
    setInput('');
    setBusy(true);
    setError('');
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'openai',
          messages: [
            { role: 'system', content: SYSTEM },
            ...history.map(m => ({ role: m.role, content: m.text })),
          ],
        }),
      });
      if (!res.ok) {
        throw new Error(res.status === 429
          ? 'The free API is rate-limiting us right now — wait a moment and try again.'
          : `The model endpoint returned ${res.status}.`);
      }
      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content || '(empty reply)';
      setMessages([...history, { role: 'assistant', text: reply }]);
    } catch (err) {
      setError(err.message === 'Failed to fetch'
        ? 'Could not reach the free API — your network may be blocking Pollinations.'
        : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="page">
      <div className="shell">
        <div className="project-head">
          <Link to="/Project" className="back-link">← All work</Link>
          <h1>V-bot — demo chatbot</h1>
          <p className="desc">
            A thin React frontend over the free Pollinations text API — no key,
            no backend of mine. It is rate-limited by design; when it pauses,
            that is the limit, not a bug.
          </p>
        </div>

        <div className="demo center-col">
          <div className="chat-list" role="log" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={'bubble ' + (m.role === 'user' ? 'from-user' : 'from-bot')}>
                {m.text}
              </div>
            ))}
            {busy && <div className="bubble from-bot typing" aria-label="V-bot is typing">…</div>}
            <div ref={endRef} />
          </div>

          {error && <p className="chat-error" role="alert">{error}</p>}

          <form onSubmit={send} className="form-row chat-form">
            <input
              className="field"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask V-bot something…"
              aria-label="Message"
              maxLength={500}
            />
            <button className="btn btn-primary" type="submit" disabled={busy}>
              {busy ? 'Thinking…' : 'Send'}
            </button>
          </form>
          <p className="demo-note">
            Conversation stays on this page — refreshing clears it. Powered by
            Pollinations AI (free tier).
          </p>
        </div>
      </div>
    </section>
  );
};

export default DemoChat;
