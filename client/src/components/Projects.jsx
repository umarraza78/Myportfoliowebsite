import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { FaExternalLinkAlt, FaGithub, FaGlobe } from 'react-icons/fa';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa6';

// Projects are split by their `category` field in data/projects.js.
// Anything without a category counts as a university project.
const GROUPS = [
  {
    key: 'university',
    label: 'University Projects',
    Icon: FaGraduationCap,
    blurb: 'Coursework, labs and semester projects across full-stack, DevOps, cloud and AI.',
  },
  {
    key: 'professional',
    label: 'Professional & Freelance',
    Icon: FaBriefcase,
    blurb: 'Client work, freelance builds and products I have shipped independently.',
  },
];

const categoryOf = (p) => p.category || 'university';

const Projects = () => {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const switchTo = (i) => {
    if (i === active) return;
    setDirection(i > active ? 1 : -1);
    setActive(i);
  };

  const group = GROUPS[active];
  const projects = projectsData.filter((p) => categoryOf(p) === group.key);

  return (
    <section className="projects" id="projects">
      <h2 className="heading">My <span className="text-accent">Projects</span></h2>

      {/* Sliding segmented toggle */}
      <div
        className="project-toggle"
        role="tablist"
        aria-label="Project type"
        style={{ '--active': active }}
      >
        <span className="project-toggle-thumb" aria-hidden="true" />
        {GROUPS.map(({ key, label, Icon }, i) => {
          const count = projectsData.filter((p) => categoryOf(p) === key).length;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={i === active ? 'active' : ''}
              onClick={() => switchTo(i)}
            >
              <Icon />
              <span>{label}</span>
              <em>{count}</em>
            </button>
          );
        })}
      </div>

      <p key={`blurb-${group.key}`} className="project-toggle-blurb">{group.blurb}</p>

      {/* key remounts the list so the deal-in animation replays on every switch */}
      <div
        key={group.key}
        className="portfolio-container project-deck"
        style={{ '--dir': direction }}
      >
        {projects.map((project, i) => (
          <div className="portfolio-box" key={project.id} style={{ '--i': i }}>

            {/* LEFT: Content Panel */}
            <div className="portfolio-box-content">
              <h4>{project.title}</h4>
              <p>{project.shortDesc}</p>

              <div className="portfolio-box-tags">
                {project.techStack.map((tech, j) => (
                  <span key={j} className="portfolio-box-tag">{tech}</span>
                ))}
              </div>

              <div className="portfolio-box-actions">
                <Link to={`/project/${project.id}`} className="portfolio-box-link">
                  View Details <FaExternalLinkAlt size={12} />
                </Link>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="portfolio-box-link portfolio-box-link--live"
                  >
                    Live Site <FaGlobe size={13} />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="portfolio-box-link portfolio-box-link--outline"
                  >
                    GitHub <FaGithub size={14} />
                  </a>
                )}
              </div>
            </div>

            {/* RIGHT: Image Panel — always show image, never autoplay video */}
            <div className="portfolio-box-image">
              <img src={project.image} alt={project.title} />
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
