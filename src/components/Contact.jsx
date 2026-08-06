import { useState } from "react";
import Reveal from "./Reveal";
import "./Contact.css";

const EMAIL = "m.n.vignesh2004@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    // Opens Gmail's web compose window directly — this works even when the
    // visitor's device/browser has no default mail app configured, which is
    // the most common reason a plain mailto: link appears to "do nothing".
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`,
      "_blank"
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the email is still visible/selectable as text.
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <p className="eyebrow">./contact --init</p>
            <h2 className="section-title">
              Get in <span className="accent">touch</span>
            </h2>
            <p className="section-sub">
              Open to internship opportunities, collaborations, and full-time
              roles in software development and AI engineering.
            </p>
          </div>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__info-col">
            <div className="panel contact__info-card">
              <div className="contact__item">
                <div className="contact__icon contact__icon--amber">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <div className="contact__label">Email</div>
                  <a
                    href="mailto:m.n.vignesh2004@gmail.com"
                    className="contact__value"
                  >
                    m.n.vignesh2004@gmail.com
                  </a>
                  <button
                    type="button"
                    className="contact__copy-btn"
                    onClick={handleCopyEmail}
                  >
                    <i className={`fa-solid ${copied ? "fa-check" : "fa-copy"}`}></i>
                    {copied ? "Copied!" : "Copy email"}
                  </button>
                </div>
              </div>
              <div className="contact__item">
                <div className="contact__icon contact__icon--teal">
                  <i className="fa-brands fa-whatsapp"></i>
                </div>
                <div>
                  <div className="contact__label">WhatsApp</div>
                  <a
                    href="https://wa.me/917904820650"
                    target="_blank"
                    rel="noopener"
                    className="contact__value"
                  >
                    +91 7904820650
                  </a>
                </div>
              </div>
              <div className="contact__item">
                <div className="contact__icon contact__icon--amber">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <div className="contact__label">Location</div>
                  <span className="contact__value">Chennai, India</span>
                </div>
              </div>
            </div>

            <div className="contact__socials">
              <p>Find me on</p>
              <div className="contact__social-row">
                <a
                  href="https://github.com/codeby-vicky"
                  target="_blank"
                  rel="noopener"
                  className="btn btn-outline"
                >
                  <i className="fa-brands fa-github"></i> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/vignesh-m-n-2k4"
                  target="_blank"
                  rel="noopener"
                  className="btn btn-outline"
                >
                  <i className="fa-brands fa-linkedin-in"></i> LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="contact__form-col">
            <form className="panel contact__form" onSubmit={handleSubmit}>
              <h3>Send a message</h3>
              <div className="contact__form-group">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact__form-group">
                <label htmlFor="email">Your email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact__form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Let's talk about an opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary contact__submit">
                <i className="fa-solid fa-paper-plane"></i> send_message()
              </button>
              <p className="contact__form-note">
                Opens Gmail in a new tab with your message pre-filled. Prefer your
                own email app instead?{" "}
                <a href={`mailto:${EMAIL}`}>Use mailto: link</a>.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
