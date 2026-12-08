import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaCheck, FaPaperPlane } from 'react-icons/fa6';
import { servicesData, getService } from '../data/services';
import { sendMessage, CONTACT_EMAIL } from '../config/contact';

const NOT_SURE = { slug: 'not-sure', door: 'Not sure yet', title: 'Not sure yet', color: '#4f46e5', tint: '#e0e7ff' };
const SERVICES = [...servicesData, NOT_SURE];
const BUDGETS = ['Under $500', '$500 – $1,500', '$1,500 – $5,000', '$5,000+', 'Not sure'];
const TIMELINES = ['ASAP', '2 – 4 weeks', '1 – 3 months', 'Flexible'];

const EMPTY = { name: '', email: '', company: '', budget: '', timeline: '', details: '' };

const Chips = ({ name, options, value, onChange }) => (
  <div className="sp-chips" role="radiogroup" aria-label={name}>
    {options.map((opt) => (
      <button
        type="button"
        key={opt}
        role="radio"
        aria-checked={value === opt}
        className={value === opt ? 'on' : ''}
        onClick={() => onChange(value === opt ? '' : opt)}
      >
        {opt}
      </button>
    ))}
  </div>
);

const StartProject = () => {
  const [params] = useSearchParams();
  const initial = getService(params.get('service')) ? params.get('service') : servicesData[0].slug;

  const [serviceSlug, setServiceSlug] = useState(initial);
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const service = SERVICES.find((s) => s.slug === serviceSlug) || NOT_SURE;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Start a project | Muhammad Umar Raza';
  }, []);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target ? e.target.value : e });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', text: '' });
    try {
      await sendMessage({
        subject: `New project enquiry: ${service.title} from ${form.name}`,
        from_name: 'Portfolio: Start a Project',
        name: form.name,
        email: form.email, // set as reply-to, so replying goes straight to the client
        service: service.title,
        company: form.company || '-',
        budget: form.budget || 'Not specified',
        timeline: form.timeline || 'Not specified',
        message: form.details,
        botcheck: e.target.botcheck.checked,
      });
      setStatus({ state: 'sent', text: '' });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ state: 'error', text: err.message });
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Project enquiry: ${service.title}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nService: ${service.title}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\n\n${form.details}`
  )}`;

  return (
    <div className="sp" style={{ '--door': service.color, '--tint': service.tint }}>
      <nav className="svc-nav">
        {getService(params.get('service')) ? (
          <Link to={`/services/${params.get('service')}`} className="svc-back"><FaArrowLeft /> Back</Link>
        ) : (
          <a href="/#services" className="svc-back"><FaArrowLeft /> Back</a>
        )}
        <span className="svc-nav-door">Start a project</span>
      </nav>

      <div className="sp-grid">
        {/* LEFT: pitch */}
        <aside className="sp-aside">
          <p className="svc-kicker">Let's work together</p>
          <h1 className="sp-title">Tell me about <span>your project</span></h1>
          <p className="sp-lead">
            Share a few details and I'll reply within 24 hours with questions, ideas and a clear quote.
            No commitment needed.
          </p>
          <ol className="sp-steps">
            <li><b>1</b><span><strong>You send the brief</strong>Takes about a minute.</span></li>
            <li><b>2</b><span><strong>We have a quick call</strong>To agree on scope, timeline and budget.</span></li>
            <li><b>3</b><span><strong>I start building</strong>With regular updates and previews.</span></li>
          </ol>
          <p className="sp-direct">
            Prefer email? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </aside>

        {/* RIGHT: form */}
        <div className="sp-card">
          {status.state === 'sent' ? (
            <div className="sp-done" role="status">
              <span className="sp-done-icon"><FaCheck /></span>
              <h2>Message sent!</h2>
              <p>Thanks for reaching out. I've received your enquiry and will reply to your email within 24 hours.</p>
              <div className="sp-done-actions">
                <a href="/#services" className="svc-btn svc-btn--solid">Explore more <FaArrowRight /></a>
                <button type="button" className="svc-btn svc-btn--ghost" onClick={() => setStatus({ state: 'idle', text: '' })}>
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="sp-form">
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />

              <fieldset>
                <legend>What do you need?</legend>
                <div className="sp-services">
                  {SERVICES.map((s) => (
                    <button
                      type="button"
                      key={s.slug}
                      className={`sp-service${s.slug === serviceSlug ? ' on' : ''}`}
                      style={{ '--c': s.color }}
                      aria-pressed={s.slug === serviceSlug}
                      onClick={() => setServiceSlug(s.slug)}
                    >
                      <i />
                      {s.door}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="sp-row">
                <label>
                  <span>Your name *</span>
                  <input name="name" value={form.name} onChange={set('name')} required placeholder="Jane Smith" />
                </label>
                <label>
                  <span>Email *</span>
                  <input type="email" name="email" value={form.email} onChange={set('email')} required placeholder="jane@company.com" />
                </label>
              </div>

              <label>
                <span>Company or website <em>(optional)</em></span>
                <input name="company" value={form.company} onChange={set('company')} placeholder="company.com" />
              </label>

              <fieldset>
                <legend>Budget</legend>
                <Chips name="Budget" options={BUDGETS} value={form.budget} onChange={set('budget')} />
              </fieldset>

              <fieldset>
                <legend>Timeline</legend>
                <Chips name="Timeline" options={TIMELINES} value={form.timeline} onChange={set('timeline')} />
              </fieldset>

              <label>
                <span>Project details *</span>
                <textarea
                  name="details"
                  rows="5"
                  value={form.details}
                  onChange={set('details')}
                  required
                  placeholder="What are you building, who is it for, and which features matter most?"
                />
              </label>

              <button type="submit" className="svc-btn svc-btn--solid sp-submit" disabled={status.state === 'sending'}>
                {status.state === 'sending' ? 'Sending…' : <>Send enquiry <FaPaperPlane /></>}
              </button>

              {status.state === 'error' && (
                <p className="contact-status contact-status--error" role="alert">
                  {status.text} You can also <a href={mailtoHref}>email me directly</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default StartProject;
