'use client';
import { useState } from 'react';
import { Magnetic } from './fx';
import { Arrow } from './ui';

/* Set this to your email to receive form messages by email.
   While it's empty, the form copies the message and opens an Instagram chat instead. */
const CONTACT_EMAIL = '';

export default function ContactForm() {
  const [err, setErr] = useState({ name: '', email: '', msg: '' });
  const [status, setStatus] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim(), reason = f.reason.value;
    const next = {
      name: name ? '' : 'Please type your name.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please type an email address like name@gmail.com.',
      msg: msg ? '' : 'Please type your message.',
    };
    setErr(next);
    if (next.name || next.email || next.msg) return;
    const text = `${reason}\n\n${msg}\n\nFrom ${name} (${email})`;
    if (CONTACT_EMAIL) {
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('ChessVathiyar: ' + reason)}&body=${encodeURIComponent(text)}`;
      setStatus('Your email app is opening with the message ready to send.');
    } else {
      let copied = false;
      try { await navigator.clipboard.writeText(text); copied = true; } catch (_) {}
      window.open('https://ig.me/m/chessvathiyar', '_blank', 'noopener');
      setStatus(copied ? 'Your message is copied. Paste it into the Instagram chat that just opened.' : 'Instagram is opening. Copy your message above and paste it into the chat.');
    }
  }

  return (
    <form className="form" id="contactForm" noValidate onSubmit={onSubmit}>
      <div className="field"><label htmlFor="fName">Your name</label><input id="fName" name="name" autoComplete="name" required /><p className="err" id="eName">{err.name}</p></div>
      <div className="field"><label htmlFor="fEmail">Your email</label><input id="fEmail" name="email" type="email" autoComplete="email" required /><p className="err" id="eEmail">{err.email}</p></div>
      <div className="field"><label htmlFor="fReason">What is it about?</label>
        <select id="fReason" name="reason"><option>A question about chess</option><option>A collaboration</option><option>Something else</option></select></div>
      <div className="field"><label htmlFor="fMsg">Your message</label><textarea id="fMsg" name="message" rows={5} required /><p className="err" id="eMsg">{err.msg}</p></div>
      <Magnetic type="submit" className="cta">Send the message <Arrow /></Magnetic>
      <p className="status" id="fStatus" role="status">{status}</p>
    </form>
  );
}
