import React, { useEffect, useState } from 'react';

// A small illustrated street scene with a live object-detection overlay.
// Every bounding box sits inside the same SVG group as its object, so boxes track
// moving objects (the car drives through, the worker and dog walk).

const CLASSES = {
  person: '#22c55e',
  helmet: '#f59e0b',
  car: '#38bdf8',
  dog: '#e879f9',
  light: '#f43f5e',
};

const BASE_CONF = { person: 0.96, helmet: 0.91, car: 0.94, dog: 0.89, light: 0.87 };

// Bounding box with corner brackets and a label tab; `d` staggers the lock-on
const Box = ({ x, y, w, h, cls, label, conf, d = 0, below = false }) => {
  const c = CLASSES[cls];
  const text = `${label} ${conf.toFixed(2)}`;
  const tw = text.length * 5.4 + 8;
  const k = Math.min(10, w / 3, h / 3);
  const ty = below ? y + h : y - 13;
  return (
    <g className="det" style={{ '--d': `${d}s` }}>
      <rect x={x} y={y} width={w} height={h} fill={c} fillOpacity="0.08" stroke={c} strokeWidth="1.4" rx="2" />
      <path
        d={`M${x} ${y + k}V${y}H${x + k} M${x + w - k} ${y}H${x + w}V${y + k} M${x + w} ${y + h - k}V${y + h}H${x + w - k} M${x + k} ${y + h}H${x}V${y + h - k}`}
        fill="none" stroke={c} strokeWidth="3" strokeLinecap="round"
      />
      <rect x={x - 0.7} y={ty} width={tw} height="13" rx="2" fill={c} />
      <text x={x + 4} y={ty + 9.4} className="det-label">{text}</text>
    </g>
  );
};

const VisionScene = () => {
  const [conf, setConf] = useState(BASE_CONF);

  // small confidence jitter, like a live model running frame by frame
  useEffect(() => {
    const id = setInterval(() => {
      setConf(Object.fromEntries(
        Object.entries(BASE_CONF).map(([k, v]) => [k, Math.min(0.99, v + (Math.random() - 0.5) * 0.04)])
      ));
    }, 700);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="scene scene-vision" aria-hidden="true">
      <div className="vision-frame">
        <svg className="vision-svg" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="vsSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1e293b" />
              <stop offset="1" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="vsCar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ef4444" />
              <stop offset="1" stopColor="#991b1b" />
            </linearGradient>
            <radialGradient id="vsLamp" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#fde68a" stopOpacity="0.55" />
              <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* sky + skyline */}
          <rect width="480" height="300" fill="url(#vsSky)" />
          <circle cx="400" cy="46" r="16" fill="#e2e8f0" opacity="0.85" />
          <g fill="#0f172a">
            <rect x="0" y="92" width="58" height="120" />
            <rect x="62" y="60" width="44" height="152" />
            <rect x="110" y="104" width="62" height="108" />
            <rect x="176" y="72" width="40" height="140" />
            <rect x="220" y="112" width="70" height="100" />
            <rect x="294" y="52" width="48" height="160" />
            <rect x="346" y="96" width="66" height="116" />
            <rect x="416" y="78" width="64" height="134" />
          </g>
          <g fill="#facc15" opacity="0.7">
            {[[70, 72], [86, 72], [70, 96], [86, 120], [184, 86], [198, 110], [302, 66], [318, 66],
              [302, 90], [318, 138], [356, 108], [372, 108], [388, 132], [426, 92], [446, 116], [12, 104], [30, 128],
              [124, 116], [148, 140], [232, 124], [258, 148]].map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="8" height="10" rx="1" />
            ))}
          </g>

          {/* street */}
          <rect x="0" y="208" width="480" height="14" fill="#475569" />
          <rect x="0" y="222" width="480" height="78" fill="#1f2937" />
          <g fill="#e2e8f0" opacity="0.55">
            {[0, 70, 140, 210, 280, 350, 420].map((x) => <rect key={x} x={x + 10} y="266" width="38" height="4" rx="2" />)}
          </g>
          <ellipse cx="34" cy="120" rx="46" ry="60" fill="url(#vsLamp)" />

          {/* traffic light */}
          <g>
            <rect x="32" y="128" width="4" height="82" fill="#64748b" />
            <rect x="24" y="92" width="20" height="44" rx="4" fill="#0b1120" stroke="#475569" />
            <circle cx="34" cy="101" r="5" fill="#ef4444" className="vs-red" />
            <circle cx="34" cy="114" r="5" fill="#422006" />
            <circle cx="34" cy="127" r="5" fill="#14532d" />
            <Box x={20} y={88} w={28} h={52} cls="light" label="traffic light" conf={conf.light} d={2.2} />
          </g>

          {/* worker in a hard hat, walking */}
          <g className="vs-walker">
            <g className="vs-bob">
              <rect x="146" y="176" width="6" height="34" rx="3" fill="#1e3a8a" className="vs-leg vs-leg--a" />
              <rect x="156" y="176" width="6" height="34" rx="3" fill="#1e40af" className="vs-leg vs-leg--b" />
              <rect x="142" y="142" width="24" height="38" rx="7" fill="#f97316" />
              <rect x="142" y="158" width="24" height="4" fill="#fde68a" />
              <rect x="138" y="146" width="6" height="26" rx="3" fill="#fdba74" />
              <rect x="164" y="146" width="6" height="26" rx="3" fill="#fdba74" />
              <circle cx="154" cy="131" r="9" fill="#fdba74" />
              <path d="M143 129a11 11 0 0 1 22 0z" fill="#facc15" />
              <rect x="141" y="127" width="26" height="3" rx="1.5" fill="#eab308" />
            </g>
            <Box x={135} y={116} w={38} h={96} cls="person" label="person" conf={conf.person} d={1.4} below />
            <Box x={140} y={117} w={28} h={14} cls="helmet" label="helmet" conf={conf.helmet} d={2.6} />

            {/* dog on the walk */}
            <g transform="translate(16 0)">
            <g className="vs-bob vs-bob--fast">
              <path d="M207 192q-8 -6 -12 -2" stroke="#a16207" strokeWidth="3" fill="none" strokeLinecap="round" />
              <ellipse cx="190" cy="196" rx="15" ry="7" fill="#ca8a04" />
              <rect x="179" y="199" width="4" height="12" rx="2" fill="#a16207" />
              <rect x="197" y="199" width="4" height="12" rx="2" fill="#a16207" />
              <circle cx="176" cy="188" r="7" fill="#ca8a04" />
              <path d="M172 183l-3 -6 6 3z" fill="#a16207" />
              <ellipse cx="170" cy="190" rx="4" ry="3" fill="#ca8a04" />
              <circle cx="167" cy="190" r="1.4" fill="#111" />
            </g>
            <Box x={164} y={178} w={46} h={34} cls="dog" label="dog" conf={conf.dog} d={3.0} />
            </g>
          </g>

          {/* car driving through */}
          <g className="vs-car">
            <path d="M262 236l18 -24h70l26 24z" fill="url(#vsCar)" />
            <path d="M286 216h28v18h-40zM320 216h26l18 18h-44z" fill="#bae6fd" opacity="0.85" />
            <rect x="248" y="232" width="148" height="30" rx="10" fill="url(#vsCar)" />
            <rect x="388" y="240" width="9" height="6" rx="2" fill="#fef9c3" />
            <ellipse cx="420" cy="243" rx="30" ry="7" fill="#fef9c3" opacity="0.25" />
            <rect x="248" y="240" width="6" height="6" rx="2" fill="#f87171" />
            {[282, 362].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="262" r="13" fill="#0b1120" />
                <circle cx={cx} cy="262" r="6" fill="#94a3b8" />
              </g>
            ))}
            <Box x={244} y={206} w={156} h={72} cls="car" label="car" conf={conf.car} d={0.8} />
          </g>
        </svg>

        <div className="vision-scan" />
        <div className="vision-hud vision-hud--top">
          <span className="vision-live">● LIVE</span>
          <span>cam_02 · street</span>
        </div>
        <div className="vision-hud">
          <span>YOLO · fine-tuned</span>
          <span>32 FPS</span>
        </div>
      </div>

      <div className="vision-legend">
        {[['person', 'person'], ['helmet', 'helmet'], ['car', 'car'], ['dog', 'dog'], ['light', 'traffic light']].map(([k, name], i) => (
          <span key={k} style={{ '--c': CLASSES[k], '--i': i }}><i />{name}</span>
        ))}
        <b>mAP 0.91</b>
      </div>
    </div>
  );
};

export default VisionScene;
