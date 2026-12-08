import React, { useEffect, useState } from 'react';

// Roles that rotate on the spiral-binder card in the hero.
// Hovering pauses the rotation and reveals the skills for the visible role.
const ROLES = [
  {
    title: 'Full-Stack Developer',
    skills: ['React', 'Next.js', 'Node.js', 'NestJS', 'Express', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'Cloud Engineer',
    skills: ['AWS', 'Terraform', 'VPC', 'EC2 Auto Scaling', 'S3', 'IaC'],
  },
  {
    title: 'DevOps Engineer',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'CI/CD', 'SonarQube'],
  },
  {
    title: 'AI / CV Engineer',
    skills: ['Model Fine-tuning', 'PyTorch', 'YOLO', 'OpenCV', 'MediaPipe', 'NumPy / Pandas'],
  },
];

const RING_COUNT = 12;
const INTERVAL_MS = 2600;

const RoleCard = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  const role = ROLES[index];

  return (
    <div
      className={`role-card ${paused ? 'is-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      tabIndex={0}
      aria-label={`Role: ${role.title}. Hover to see skills.`}
    >
      <div className="role-card-rings" aria-hidden="true">
        {Array.from({ length: RING_COUNT }).map((_, i) => (
          <span key={i} className="role-card-ring" />
        ))}
      </div>

      <div className="role-card-page">
        {/* key forces the flip animation to replay on every change */}
        <span key={role.title} className="role-card-title">{role.title}</span>
      </div>

      <div className="role-card-skills" aria-live="polite">
        {role.skills.map((s) => (
          <span key={s} className="role-card-chip">{s}</span>
        ))}
      </div>

      <div className="role-card-dots">
        {ROLES.map((r, i) => (
          <button
            key={r.title}
            type="button"
            className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)}
            aria-label={`Show ${r.title}`}
          />
        ))}
      </div>
    </div>
  );
};

export default RoleCard;
