import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicesData } from '../data/services';

const OPEN_MS = 750;   // door swings open
const PORTAL_MS = 650; // light floods the screen

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Door = ({ service, index, opening, onOpen }) => {
  const isOpening = opening === service.slug;
  return (
    <button
      type="button"
      className={`door-unit${isOpening ? ' is-opening' : ''}`}
      style={{ '--door': service.color, '--i': index }}
      onClick={() => onOpen(service)}
      aria-label={`Open the ${service.door} door: ${service.title}`}
      disabled={!!opening}
    >
      <span className="door-frame">
        {/* light and a peek of the room behind the door */}
        <span className="door-room" aria-hidden="true">
          <span className="door-room-glow" />
          <span className="door-room-label">{service.title}</span>
        </span>

        <span className="door-leaf" aria-hidden="true">
          <span className="door-panel door-panel--top" />
          <span className="door-panel door-panel--bottom" />
          <span className="door-plaque">{service.door}</span>
          <span className="door-knob" />
        </span>
      </span>
      <span className="door-floor" aria-hidden="true" />
      <span className="door-caption">
        <strong>{service.door}</strong>
        <em>Open door →</em>
      </span>
    </button>
  );
};

const Doors = () => {
  const navigate = useNavigate();
  const [opening, setOpening] = useState(null);
  const [portal, setPortal] = useState(null);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleOpen = (service) => {
    if (opening) return;
    const to = `/services/${service.slug}`;
    if (prefersReducedMotion()) {
      navigate(to);
      return;
    }
    setOpening(service.slug);
    timers.current.push(
      setTimeout(() => setPortal(service), OPEN_MS),
      setTimeout(() => navigate(to), OPEN_MS + PORTAL_MS)
    );
  };

  return (
    <section className="doors" id="services">
      <div className="doors-stage">
        <p className="doors-kicker">Services for clients</p>
        <h2 className="doors-title">
          Magic happens <span>behind the doors</span>
        </h2>
        <p className="doors-sub">Pick a door to see what I can build for you.</p>

        <div className="doors-row">
          {servicesData.map((service, i) => (
            <Door key={service.slug} service={service} index={i} opening={opening} onOpen={handleOpen} />
          ))}
        </div>
      </div>

      {portal && (
        <div className="door-portal" style={{ '--door': portal.color }} aria-hidden="true">
          <span>{portal.title}</span>
        </div>
      )}
    </section>
  );
};

export default Doors;
