import React, { useState } from 'react';
import {
  FaJava, FaDatabase, FaAws, FaSliders,
  FaCode, FaLayerGroup, FaCloud, FaInfinity, FaRobot,
} from 'react-icons/fa6';
import {
  SiCplusplus, SiPython, SiDotnet,
  SiReact, SiNextdotjs, SiNodedotjs, SiNestjs, SiExpress, SiMongodb,
  SiPostman, SiNumpy, SiPandas,
  SiTerraform, SiLinux, SiGnubash, SiGit,
  SiDocker, SiKubernetes, SiJenkins, SiGithubactions, SiSonarqubeserver,
  SiPytorch, SiUltralytics, SiOpencv, SiMediapipe,
} from 'react-icons/si';

// Each category is one binder card in the looping marquee.
// Hover (or tap on touch screens) pauses the loop and flips the card to show its skills,
// each as its real brand logo in brand colour.
const CATEGORIES = [
  {
    title: 'Languages',
    icon: <FaCode />,
    skills: [
      { Icon: SiCplusplus, name: 'C++', color: '#00599C' },
      { Icon: SiPython, name: 'Python', color: '#3776AB' },
      { Icon: FaJava, name: 'Java', color: '#E76F00' },
      { Icon: SiDotnet, name: 'C# / .NET', color: '#512BD4' },
    ],
  },
  {
    title: 'Full-Stack',
    icon: <FaLayerGroup />,
    skills: [
      { Icon: SiReact, name: 'React', color: '#61DAFB' },
      { Icon: SiNextdotjs, name: 'Next.js', color: '#000000' },
      { Icon: SiNodedotjs, name: 'Node.js', color: '#5FA04E' },
      { Icon: SiNestjs, name: 'NestJS', color: '#E0234E' },
      { Icon: SiExpress, name: 'Express', color: '#000000' },
      { Icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
    ],
  },
  {
    title: 'Data & APIs',
    icon: <FaDatabase />,
    skills: [
      { Icon: FaDatabase, name: 'SQL', color: '#336791' },
      { Icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
      { Icon: SiPostman, name: 'Postman', color: '#FF6C37' },
      { Icon: SiNumpy, name: 'NumPy', color: '#013243' },
      { Icon: SiPandas, name: 'Pandas', color: '#150458' },
    ],
  },
  {
    title: 'Cloud',
    icon: <FaCloud />,
    skills: [
      { Icon: FaAws, name: 'AWS', color: '#FF9900' },
      { Icon: SiTerraform, name: 'Terraform', color: '#844FBA' },
      { Icon: SiLinux, name: 'Linux', color: '#111111' },
      { Icon: SiGnubash, name: 'Bash', color: '#4EAA25' },
      { Icon: SiGit, name: 'Git', color: '#F05032' },
    ],
  },
  {
    title: 'DevOps & CI/CD',
    icon: <FaInfinity />,
    skills: [
      { Icon: SiDocker, name: 'Docker', color: '#2496ED' },
      { Icon: SiKubernetes, name: 'Kubernetes', color: '#326CE5' },
      { Icon: SiJenkins, name: 'Jenkins', color: '#D24939' },
      { Icon: SiGithubactions, name: 'GitHub Actions', color: '#2088FF' },
      { Icon: SiGit, name: 'Git', color: '#F05032' },
      { Icon: SiSonarqubeserver, name: 'SonarQube', color: '#4E9BCD' },
    ],
  },
  {
    title: 'AI & Vision',
    icon: <FaRobot />,
    skills: [
      { Icon: FaSliders, name: 'Fine-tuning', color: '#4F46E5' },
      { Icon: SiPytorch, name: 'PyTorch', color: '#EE4C2C' },
      { Icon: SiUltralytics, name: 'YOLO', color: '#111F68' },
      { Icon: SiOpencv, name: 'OpenCV', color: '#5C3EE8' },
      { Icon: SiMediapipe, name: 'MediaPipe', color: '#0097A7' },
    ],
  },
];

const SkillCard = ({ cat, isOpen, onToggle, hidden }) => (
  <div
    className={`skill-card ${isOpen ? 'is-open' : ''}`}
    onClick={onToggle}
    aria-hidden={hidden || undefined}
  >
    <div className="skill-card-rings" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => <span key={i} />)}
    </div>
    <div className="skill-card-inner">
      <div className="skill-card-face skill-card-front">
        <span className="skill-card-icon">{cat.icon}</span>
        <h3>{cat.title}</h3>
        <span className="skill-card-hint">Hover to explore · {cat.skills.length} skills</span>
      </div>
      <div className="skill-card-face skill-card-back">
        <h4>{cat.title}</h4>
        <div className="skill-card-list">
          {cat.skills.map(({ Icon, name, color }) => (
            <div className="skill-item" key={name}>
              <span className="skill-logo" style={{ color }}><Icon /></span>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Skills = () => {
  const [openKey, setOpenKey] = useState(null);

  // The list is rendered twice so the marquee loops without a gap.
  const loop = [...CATEGORIES, ...CATEGORIES];

  return (
    <section className="skills" id="skills">
      <h2 className="heading">Technical <span className="text-accent">Expertise</span></h2>

      <div className={`skills-marquee ${openKey !== null ? 'is-paused' : ''}`}>
        <div className="skills-track">
          {loop.map((cat, i) => {
            const key = `${cat.title}-${i}`;
            return (
              <SkillCard
                key={key}
                cat={cat}
                hidden={i >= CATEGORIES.length}
                isOpen={openKey === key}
                onToggle={() => setOpenKey(openKey === key ? null : key)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
