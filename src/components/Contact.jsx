import { useState, useEffect } from "react";
import { Copy, ArrowUpRight, MessageCircle } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import Socials from "./Socials";
import { profile } from "../data/profile";
import { EMAIL, gmailComposeUrl } from "../utils/email";
import "./Contact.css";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const subject = "Portfolio contact from " + form.name.trim();
  const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email})`;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 3000);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("Copied!");
    } catch {
      setStatus("Select the address to copy it.");
    }
  }
  function update(e) {
    e.target.setCustomValidity(
      e.target.value && !e.target.value.trim() ? "Please enter text." : "",
    );
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function compose(e) {
    e.preventDefault();
    window.open(gmailComposeUrl({ subject, body }), "_blank", "noopener,noreferrer");
  }
  return (
    <Section number="09" title="Get in touch" id="contact">
      <div className="contact-grid">
        <Reveal>
          <p>
            I’d love to hear how you’re using enterprise software, ERP, full-stack engineering or
            applied AI in your work.
          </p>
          <a className="address" href={gmailComposeUrl()} target="_blank" rel="noopener">
            {EMAIL}
          </a>
          <button className="copy" onClick={copy}>
            <Copy />
            <span aria-live="polite">{status || "Copy email"}</span>
          </button>
          <a
            className="whatsapp"
            href={"https://wa.me/" + profile.whatsapp.replace(/\D/g, "")}
            target="_blank"
            rel="noopener"
          >
            <MessageCircle />
            WhatsApp · {profile.whatsapp}
          </a>
          <Socials />
        </Reveal>
        <Reveal delay={80}>
          <form onSubmit={compose}>
            <label>
              Your name
              <input name="name" autoComplete="name" required value={form.name} onChange={update} />
            </label>
            <label>
              Your email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={update}
              />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" required value={form.message} onChange={update} />
            </label>
            <button className="btn primary" type="submit">
              Compose in Gmail <ArrowUpRight />
            </button>
            <p>
              Review your draft in Gmail or <a href={mailto}>open your email app</a>.
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
