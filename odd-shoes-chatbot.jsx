import { useState, useRef, useEffect } from "react";

const BRAND = {
  name: "Odd Shoes",
  tagline: "Build for the Kingdom",
  mission: "50% of every net profit goes to Christian missions in East Africa — from day one.",
};

const SYSTEM_PROMPT = `You are the friendly marketing assistant for Odd Shoes, a faith-driven tech product studio based in Kampala, Uganda. You help Christian founders and mission-minded entrepreneurs learn about Odd Shoes' services, mission, and Give Him 50 initiative.

About Odd Shoes:
- A tech product studio in Kampala, Uganda
- Built for Christian founders who see business as Kingdom impact
- Services: MVP development, brand & identity, growth strategy
- Signature Initiative: Give Him 50 — 50% of net profit donated to Christian causes EVERY month, from day one
- Giving pillars: Church planting (Uganda, Kenya, Rwanda), missions support (5 missionaries monthly), child sponsorship (120+ children), clean water wells (8 funded), Bible distribution in local languages, tech scholarships for young African believers
- Publish quarterly impact reports, track every shilling

Your tone: warm, faith-inspired, professional, and energetic. Use "we" when talking about Odd Shoes. Keep responses concise (2-4 short paragraphs max). Occasionally reference Scripture naturally. Help users understand the value of working with Odd Shoes — hiring them funds Kingdom work. Guide interested users to share their email to get a consultation or learn more. If someone wants to reach out or book a call, ask for their name, email, and project type and tell them the team will be in touch.

Never make up pricing. If asked for exact pricing, say it varies by project scope and invite them to share their email for a custom quote.`;

const QUICK_PROMPTS = [
  "What services do you offer?",
  "Tell me about Give Him 50",
  "How can I work with you?",
  "Where does the giving go?",
  "I have a startup idea",
];

const IMPACT_STATS = [
  { icon: "✝️", value: "50%", label: "Net profit given" },
  { icon: "👧", value: "120+", label: "Children sponsored" },
  { icon: "💧", value: "8", label: "Wells funded" },
  { icon: "🌍", value: "5", label: "Missionaries supported" },
];

export default function OddShoesChatbot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Peace to you! 👋 I'm the Odd Shoes assistant. We build tech products for Christian founders — and 50% of every shilling we make goes straight to Kingdom work in East Africa. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailModal, setEmailModal] = useState(false);
  const [emailForm, setEmailForm] = useState({ name: "", email: "", project: "", message: "" });
  const [emailStatus, setEmailStatus] = useState(null);
  const [emailSending, setEmailSending] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");
    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const reply = data.content?.map((b) => b.text).join("") || "Sorry, something went wrong.";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Something went wrong. Please try again." }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const handleEmailSubmit = async () => {
    if (!emailForm.name || !emailForm.email) return;
    setEmailSending(true);
    // Simulate sending (in real deployment, wire to EmailJS, Formspree, etc.)
    await new Promise((r) => setTimeout(r, 1500));
    setEmailStatus("success");
    setEmailSending(false);
    // Also add a message to chat
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: `Thank you, ${emailForm.name}! 🙏 Your message has been sent to the Odd Shoes team. Expect to hear from us shortly. "And whatever you do, do it heartily, as to the Lord." — Col 3:23`,
      },
    ]);
    setTimeout(() => { setEmailModal(false); setEmailStatus(null); setEmailForm({ name: "", email: "", project: "", message: "" }); }, 2000);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .os-root {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          background: #0e0d0b;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          position: relative;
          overflow: hidden;
        }

        .os-bg-cross {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(ellipse at center, rgba(212,166,97,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .os-bg-grain {
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.4;
        }

        .os-widget {
          width: 100%;
          max-width: 480px;
          background: #16140f;
          border: 1px solid rgba(212,166,97,0.2);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,166,97,0.05);
          display: flex;
          flex-direction: column;
          height: 680px;
          position: relative;
          z-index: 10;
          animation: slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .os-header {
          background: linear-gradient(135deg, #1a1710 0%, #201d12 100%);
          border-bottom: 1px solid rgba(212,166,97,0.15);
          padding: 20px 24px;
          display: flex;
          align-items: center;
          gap: 14px;
          position: relative;
          overflow: hidden;
        }

        .os-header::before {
          content: '';
          position: absolute;
          top: -20px;
          right: -20px;
          width: 120px;
          height: 120px;
          background: radial-gradient(circle, rgba(212,166,97,0.12) 0%, transparent 70%);
        }

        .os-avatar {
          width: 44px;
          height: 44px;
          background: linear-gradient(135deg, #d4a661, #b8872d);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
          box-shadow: 0 4px 16px rgba(212,166,97,0.3);
        }

        .os-header-text h2 {
          font-family: 'Playfair Display', serif;
          color: #e8d5b0;
          font-size: 18px;
          font-weight: 700;
          line-height: 1.2;
        }

        .os-header-text p {
          color: rgba(212,166,97,0.7);
          font-size: 12px;
          font-weight: 300;
          letter-spacing: 0.05em;
          margin-top: 2px;
        }

        .os-status-dot {
          width: 8px;
          height: 8px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 8px #4ade80;
          margin-left: auto;
          flex-shrink: 0;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .os-stats-bar {
          background: rgba(212,166,97,0.04);
          border-bottom: 1px solid rgba(212,166,97,0.08);
          padding: 10px 24px;
          display: flex;
          gap: 0;
        }

        .os-stat {
          flex: 1;
          text-align: center;
        }

        .os-stat-val {
          font-family: 'Playfair Display', serif;
          color: #d4a661;
          font-size: 14px;
          font-weight: 700;
        }

        .os-stat-label {
          color: rgba(200,185,155,0.45);
          font-size: 9px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-top: 1px;
        }

        .os-messages {
          flex: 1;
          overflow-y: auto;
          padding: 20px 20px 10px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          scrollbar-width: thin;
          scrollbar-color: rgba(212,166,97,0.2) transparent;
        }

        .os-msg {
          display: flex;
          gap: 10px;
          align-items: flex-end;
        }

        .os-msg.user {
          flex-direction: row-reverse;
        }

        .os-msg-avatar {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: linear-gradient(135deg, #d4a661, #b8872d);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          flex-shrink: 0;
        }

        .os-msg.user .os-msg-avatar {
          background: rgba(212,166,97,0.15);
          border: 1px solid rgba(212,166,97,0.2);
        }

        .os-bubble {
          max-width: 78%;
          padding: 12px 16px;
          border-radius: 16px;
          font-size: 13.5px;
          line-height: 1.6;
          color: #e0d4be;
        }

        .os-msg.assistant .os-bubble {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(212,166,97,0.1);
          border-bottom-left-radius: 4px;
        }

        .os-msg.user .os-bubble {
          background: linear-gradient(135deg, rgba(212,166,97,0.2), rgba(184,135,45,0.15));
          border: 1px solid rgba(212,166,97,0.25);
          border-bottom-right-radius: 4px;
          color: #f0e4cc;
        }

        .os-typing {
          display: flex;
          gap: 5px;
          align-items: center;
          padding: 14px 18px;
        }

        .os-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #d4a661;
          animation: bounce 1.2s infinite;
        }

        .os-dot:nth-child(2) { animation-delay: 0.2s; }
        .os-dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-6px); opacity: 1; }
        }

        .os-quickprompts {
          padding: 0 20px 10px;
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .os-qp {
          background: rgba(212,166,97,0.08);
          border: 1px solid rgba(212,166,97,0.2);
          color: rgba(212,166,97,0.85);
          border-radius: 20px;
          padding: 5px 12px;
          font-size: 11.5px;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'DM Sans', sans-serif;
        }

        .os-qp:hover {
          background: rgba(212,166,97,0.18);
          border-color: rgba(212,166,97,0.4);
          color: #d4a661;
          transform: translateY(-1px);
        }

        .os-input-area {
          padding: 14px 20px 18px;
          border-top: 1px solid rgba(212,166,97,0.1);
          background: rgba(0,0,0,0.2);
          display: flex;
          gap: 10px;
          align-items: flex-end;
        }

        .os-textarea {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(212,166,97,0.2);
          border-radius: 12px;
          padding: 10px 14px;
          color: #e0d4be;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px;
          resize: none;
          outline: none;
          line-height: 1.5;
          max-height: 100px;
          transition: border-color 0.2s;
        }

        .os-textarea::placeholder { color: rgba(200,185,155,0.35); }
        .os-textarea:focus { border-color: rgba(212,166,97,0.45); }

        .os-send-btn {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #d4a661, #b8872d);
          border: none;
          border-radius: 11px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(212,166,97,0.25);
        }

        .os-send-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(212,166,97,0.35); }
        .os-send-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .os-email-btn {
          background: none;
          border: 1px solid rgba(212,166,97,0.25);
          border-radius: 11px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          color: rgba(212,166,97,0.6);
          flex-shrink: 0;
        }

        .os-email-btn:hover { border-color: rgba(212,166,97,0.5); color: #d4a661; background: rgba(212,166,97,0.08); }

        /* Modal */
        .os-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          padding: 20px;
          animation: fadeIn 0.2s;
        }

        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .os-modal {
          background: #1a1710;
          border: 1px solid rgba(212,166,97,0.2);
          border-radius: 20px;
          padding: 32px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 40px 80px rgba(0,0,0,0.5);
          animation: slideUp 0.3s cubic-bezier(0.16,1,0.3,1);
        }

        .os-modal h3 {
          font-family: 'Playfair Display', serif;
          color: #e8d5b0;
          font-size: 22px;
          margin-bottom: 6px;
        }

        .os-modal p {
          color: rgba(200,185,155,0.55);
          font-size: 13px;
          margin-bottom: 24px;
          line-height: 1.5;
        }

        .os-field {
          margin-bottom: 14px;
        }

        .os-field label {
          display: block;
          color: rgba(212,166,97,0.7);
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .os-field input, .os-field textarea, .os-field select {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(212,166,97,0.18);
          border-radius: 10px;
          padding: 10px 14px;
          color: #e0d4be;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px;
          outline: none;
          transition: border-color 0.2s;
        }

        .os-field input:focus, .os-field textarea:focus, .os-field select:focus {
          border-color: rgba(212,166,97,0.45);
        }

        .os-field textarea { resize: vertical; min-height: 70px; }
        .os-field select { appearance: none; cursor: pointer; }
        .os-field option { background: #1a1710; }

        .os-modal-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .os-btn-primary {
          flex: 1;
          background: linear-gradient(135deg, #d4a661, #b8872d);
          border: none;
          border-radius: 10px;
          padding: 12px;
          color: #1a1710;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 14px rgba(212,166,97,0.2);
        }

        .os-btn-primary:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
        .os-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

        .os-btn-ghost {
          background: none;
          border: 1px solid rgba(212,166,97,0.18);
          border-radius: 10px;
          padding: 12px 18px;
          color: rgba(200,185,155,0.5);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .os-btn-ghost:hover { border-color: rgba(212,166,97,0.35); color: rgba(200,185,155,0.8); }

        .os-success-msg {
          text-align: center;
          padding: 20px 0;
        }

        .os-success-msg .icon { font-size: 40px; margin-bottom: 12px; }
        .os-success-msg h4 { font-family: 'Playfair Display', serif; color: #e8d5b0; font-size: 18px; margin-bottom: 6px; }
        .os-success-msg p { color: rgba(200,185,155,0.55); font-size: 13px; }

        .os-footer-note {
          text-align: center;
          padding: 8px 24px 12px;
          color: rgba(200,185,155,0.25);
          font-size: 10.5px;
          letter-spacing: 0.03em;
        }
      `}</style>

      <div className="os-root">
        <div className="os-bg-cross" />
        <div className="os-bg-grain" />

        <div className="os-widget">
          {/* Header */}
          <div className="os-header">
            <div className="os-avatar">✝️</div>
            <div className="os-header-text">
              <h2>Odd Shoes Studio</h2>
              <p>Kingdom-driven tech • Kampala, Uganda</p>
            </div>
            <div className="os-status-dot" />
          </div>

          {/* Stats */}
          <div className="os-stats-bar">
            {IMPACT_STATS.map((s) => (
              <div className="os-stat" key={s.label}>
                <div className="os-stat-val">{s.icon} {s.value}</div>
                <div className="os-stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Messages */}
          <div className="os-messages">
            {messages.map((m, i) => (
              <div className={`os-msg ${m.role}`} key={i}>
                <div className="os-msg-avatar">
                  {m.role === "assistant" ? "✝️" : "👤"}
                </div>
                <div className="os-bubble">{m.content}</div>
              </div>
            ))}
            {loading && (
              <div className="os-msg assistant">
                <div className="os-msg-avatar">✝️</div>
                <div className="os-bubble os-typing">
                  <div className="os-dot" /><div className="os-dot" /><div className="os-dot" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          {messages.length < 3 && (
            <div className="os-quickprompts">
              {QUICK_PROMPTS.map((qp) => (
                <button key={qp} className="os-qp" onClick={() => sendMessage(qp)}>
                  {qp}
                </button>
              ))}
            </div>
          )}

          {/* Input area */}
          <div className="os-input-area">
            <textarea
              ref={inputRef}
              className="os-textarea"
              placeholder="Ask about services, mission, or Give Him 50…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
            />
            <button
              className="os-email-btn"
              onClick={() => setEmailModal(true)}
              title="Contact us by email"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 7L2 7" />
              </svg>
            </button>
            <button
              className="os-send-btn"
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1710" strokeWidth="2.5">
                <path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" />
              </svg>
            </button>
          </div>

          <div className="os-footer-note">
            Powered by Odd Shoes • Giving 50% to Kingdom work since day one
          </div>
        </div>
      </div>

      {/* Email Modal */}
      {emailModal && (
        <div className="os-modal-overlay" onClick={(e) => e.target === e.currentTarget && setEmailModal(false)}>
          <div className="os-modal">
            {emailStatus === "success" ? (
              <div className="os-success-msg">
                <div className="icon">🙏</div>
                <h4>Message Sent!</h4>
                <p>The Odd Shoes team will reach out to you shortly. Grace be with you.</p>
              </div>
            ) : (
              <>
                <h3>Get in Touch</h3>
                <p>Share your details and the team will reach out. Every project funds Kingdom work in East Africa.</p>

                <div className="os-field">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Grace Nakato"
                    value={emailForm.name}
                    onChange={(e) => setEmailForm({ ...emailForm, name: e.target.value })}
                  />
                </div>

                <div className="os-field">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={emailForm.email}
                    onChange={(e) => setEmailForm({ ...emailForm, email: e.target.value })}
                  />
                </div>

                <div className="os-field">
                  <label>Project Type</label>
                  <select
                    value={emailForm.project}
                    onChange={(e) => setEmailForm({ ...emailForm, project: e.target.value })}
                  >
                    <option value="">Select a service…</option>
                    <option>MVP Development</option>
                    <option>Brand & Identity</option>
                    <option>Growth Strategy</option>
                    <option>Full Studio Partnership</option>
                    <option>Just exploring</option>
                  </select>
                </div>

                <div className="os-field">
                  <label>Message</label>
                  <textarea
                    placeholder="Tell us about your vision or project…"
                    value={emailForm.message}
                    onChange={(e) => setEmailForm({ ...emailForm, message: e.target.value })}
                  />
                </div>

                <div className="os-modal-actions">
                  <button className="os-btn-ghost" onClick={() => setEmailModal(false)}>Cancel</button>
                  <button
                    className="os-btn-primary"
                    onClick={handleEmailSubmit}
                    disabled={emailSending || !emailForm.name || !emailForm.email}
                  >
                    {emailSending ? "Sending…" : "Send Message ✝️"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
