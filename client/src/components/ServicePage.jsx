import React, { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaCheck, FaEnvelope } from 'react-icons/fa6';
import { servicesData, getService } from '../data/services';
import VisionScene from './VisionScene';

/* ── A different animated hero scene behind each door ─────────────── */

const CodeScene = () => (
  <div className="scene scene-code" aria-hidden="true">
    <div className="scene-window">
      <div className="scene-window-bar"><i /><i /><i /><span>app/page.tsx</span></div>
      <div className="scene-code-body">
        {[
          ['k', 'export default async function', 'f', ' Shop() {'],
          ['', '  const products =', 'f', ' await getProducts();'],
          ['k', '  return', '', ' ('],
          ['t', '    <Grid', '', ' items={products} />'],
          ['', '  );', '', ''],
          ['', '}', '', ''],
        ].map(([c1, a, c2, b], i) => (
          <p key={i} style={{ '--i': i }}>
            <span className={c1}>{a}</span><span className={c2}>{b}</span>
          </p>
        ))}
      </div>
    </div>
    <div className="scene-card scene-card--api"><b>GET</b> /api/products <em>200 OK · 38ms</em></div>
    <div className="scene-card scene-card--deploy"><span className="dot" /> Deployed to production</div>
    <div className="scene-card scene-card--score">Lighthouse <b>98</b></div>
  </div>
);

const AppScene = () => (
  <div className="scene scene-app" aria-hidden="true">
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="phone-header"><span /> <b>Hello, Ali 👋</b></div>
        <div className="phone-hero" />
        {[0, 1, 2].map((i) => (
          <div className="phone-row" key={i} style={{ '--i': i }}>
            <span className="phone-thumb" /><span className="phone-lines"><i /><i /></span>
          </div>
        ))}
        <div className="phone-tabbar"><i /><i /><i /><i /></div>
      </div>
    </div>
    <div className="app-toast"><span className="app-toast-icon" /> <b>Order shipped</b> <em>now</em></div>
    <div className="app-badge app-badge--android">Android</div>
    <div className="app-badge app-badge--ios">iOS</div>
  </div>
);

const DesignScene = () => (
  <div className="scene scene-design" aria-hidden="true">
    <div className="design-canvas">
      <svg viewBox="0 0 400 300" className="design-svg">
        <path className="design-path" d="M40 230 C 110 40, 230 40, 250 150 S 360 250, 370 70" />
        <circle className="design-node" cx="40" cy="230" r="6" />
        <circle className="design-node" cx="250" cy="150" r="6" />
        <circle className="design-node" cx="370" cy="70" r="6" />
      </svg>
      <span className="design-shape design-shape--circle" />
      <span className="design-shape design-shape--square" />
      <span className="design-shape design-shape--tri" />
    </div>
    <div className="design-swatches">
      {['var(--door)', '#141414', '#f5c518', '#f43f5e', '#f6f6f3'].map((c, i) => (
        <i key={i} style={{ background: c, '--i': i }} />
      ))}
    </div>
    <div className="design-type">Aa</div>
  </div>
);

const SCENES = {
  'full-stack-development': CodeScene,
  'ai-ml-computer-vision': VisionScene,
  'app-development': AppScene,
  'graphic-design': DesignScene,
};

/* ── Page ─────────────────────────────────────────────────────────── */

const ServiceView = ({ service }) => {
  const rootRef = useRef(null);
  const index = servicesData.findIndex((s) => s.slug === service.slug);
  const others = servicesData.filter((s) => s.slug !== service.slug);
  const Scene = SCENES[service.slug];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${service.title} | Muhammad Umar Raza`;

    const els = rootRef.current.querySelectorAll('.svc-reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [service]);

  return (
    <div
      ref={rootRef}
      className={`svc svc--${service.slug}`}
      style={{ '--door': service.color, '--tint': service.tint }}
    >
      {/* Entry: the door's two leaves swing open to reveal the page */}
      <div className="svc-entry" aria-hidden="true">
        <span className="svc-entry-leaf svc-entry-leaf--l" />
        <span className="svc-entry-leaf svc-entry-leaf--r" />
      </div>

      <nav className="svc-nav">
        <a href="/#services" className="svc-back"><FaArrowLeft /> All doors</a>
        <span className="svc-nav-door">Door {String(index + 1).padStart(2, '0')} / {String(servicesData.length).padStart(2, '0')}</span>
      </nav>

      {/* HERO */}
      <header className="svc-hero">
        <div className="svc-hero-text">
          <p className="svc-kicker">Behind the {service.door} door</p>
          <h1 className="svc-title">
            {service.title.split(' ').map((w, i) => (
              <span key={i} style={{ '--i': i }}><span>{w}</span></span>
            ))}
          </h1>
          <p className="svc-tagline">{service.tagline}</p>
          <div className="svc-ctas">
            <Link to={`/start-project?service=${service.slug}`} className="svc-btn svc-btn--solid">Start a project <FaArrowRight /></Link>
            <Link to={`/start-project?service=${service.slug}`} className="svc-btn svc-btn--ghost"><FaEnvelope /> Email me</Link>
          </div>
        </div>
        <div className="svc-hero-visual">{Scene && <Scene />}</div>
      </header>

      {/* INTRO */}
      <section className="svc-section svc-intro svc-reveal">
        <p>{service.intro}</p>
      </section>

      {/* WHAT I OFFER */}
      <section className="svc-section">
        <h2 className="svc-h2 svc-reveal">What I can <span>build for you</span></h2>
        <div className="svc-offers">
          {service.offerings.map(({ Icon, title, text }, i) => (
            <article className="svc-offer svc-reveal" key={title} style={{ '--i': i }}>
              <span className="svc-offer-icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TOOLS */}
      <section className="svc-section svc-tools svc-reveal">
        <h2 className="svc-h2">Tools &amp; <span>technologies</span></h2>
        <div className="svc-marquee">
          <div className="svc-marquee-track">
            {[...service.stack, ...service.stack].map(({ Icon, name, color }, i) => (
              <span className="svc-tool" key={i} aria-hidden={i >= service.stack.length}>
                <Icon style={{ color }} /> {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="svc-section">
        <h2 className="svc-h2 svc-reveal">How we'll <span>work together</span></h2>
        <ol className="svc-process svc-reveal">
          {service.process.map(({ title, text }, i) => (
            <li key={title} style={{ '--i': i }}>
              <span className="svc-step">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* DELIVERABLES + CTA */}
      <section className="svc-section svc-cta svc-reveal">
        <div>
          <h2>What you get</h2>
          <ul>
            {service.deliverables.map((d) => (
              <li key={d}><FaCheck /> {d}</li>
            ))}
          </ul>
        </div>
        <div className="svc-cta-box">
          <h3>Have a project in mind?</h3>
          <p>Tell me what you need. I usually reply within 24 hours with ideas, a timeline and a quote.</p>
          <Link to={`/start-project?service=${service.slug}`} className="svc-btn svc-btn--light">Let's talk <FaArrowRight /></Link>
        </div>
      </section>

      {/* OTHER DOORS */}
      <section className="svc-section svc-others svc-reveal">
        <h2 className="svc-h2">Open <span>another door</span></h2>
        <div className="svc-others-row">
          {others.map((s) => (
            <Link to={`/services/${s.slug}`} className="svc-mini-door" key={s.slug} style={{ '--door': s.color }}>
              <span className="svc-mini-leaf"><i /></span>
              <strong>{s.door}</strong>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

const ServicePage = () => {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) {
    return (
      <div className="project-detail-container">
        <h2>That door doesn't exist.</h2>
        <a href="/#services" className="btn">Back to the doors</a>
      </div>
    );
  }
  // key replays the entry animation when moving between doors
  return <ServiceView key={service.slug} service={service} />;
};

export default ServicePage;
