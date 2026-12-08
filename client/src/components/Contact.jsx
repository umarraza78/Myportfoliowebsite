import React, { useState } from 'react';

import { sendMessage, CONTACT_EMAIL } from '../config/contact';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', text: '' });
    try {
      await sendMessage({
        subject: `Portfolio contact from ${formData.name}`,
        from_name: 'Portfolio Contact Form',
        name: formData.name,
        email: formData.email, // Web3Forms sets this as reply-to
        message: formData.message,
        botcheck: e.target.botcheck.checked, // spam trap, real users never tick it
      });
      setStatus({ state: 'sent', text: "Thanks! Your message has been sent. I'll get back to you soon." });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({ state: 'error', text: error.message || 'Something went wrong.' });
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Portfolio contact from ${formData.name}`
  )}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;

  return (
    <section className="contact" id="contact">
      <h2 className="heading">Contact <span className="text-accent">Me</span></h2>
      <form onSubmit={handleSubmit}>
        {/* honeypot field, hidden from people */}
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />

        <div className="input-box">
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
        </div>
        <textarea name="message" cols="30" rows="10" placeholder="Your Message" value={formData.message} onChange={handleChange} required></textarea>
        <button type="submit" className="btn submit-btn" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Send Message'}
        </button>

        {status.state === 'sent' && (
          <p className="contact-status contact-status--ok" role="status">{status.text}</p>
        )}
        {status.state === 'error' && (
          <p className="contact-status contact-status--error" role="alert">
            {status.text} You can also <a href={mailtoHref}>email me directly</a>.
          </p>
        )}
      </form>
    </section>
  );
};

export default Contact;
