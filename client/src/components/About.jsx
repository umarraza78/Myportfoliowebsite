import React from 'react';
import { FaAws } from 'react-icons/fa6';
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiNestjs, SiMongodb,
  SiPytorch, SiUltralytics, SiOpencv, SiMediapipe, SiPython,
  SiDocker, SiKubernetes, SiJenkins, SiGithubactions, SiSonarqubeserver,
  SiTerraform, SiLinux, SiGnubash, SiGit,
} from 'react-icons/si';

// Each pillar shows its tools as brand-coloured logos in a vertical strip on the left.
const PILLARS = [
  {
    title: 'Full-Stack Development',
    text: 'I design and build production-ready web applications end to end: React and Next.js front-ends with server-side rendering, backed by Node.js, NestJS and Express APIs and well-modelled MongoDB data. I focus on clean architecture and fast, responsive interfaces.',
    logos: [
      { Icon: SiReact, name: 'React', color: '#61DAFB' },
      { Icon: SiNextdotjs, name: 'Next.js', color: '#000000' },
      { Icon: SiNodedotjs, name: 'Node.js', color: '#5FA04E' },
      { Icon: SiNestjs, name: 'NestJS', color: '#E0234E' },
      { Icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
    ],
  },
  {
    title: 'AI & Computer Vision',
    text: 'I build deep learning and computer vision systems: training and fine-tuning models in PyTorch, real-time object detection with YOLO, and image processing with OpenCV and MediaPipe. I then turn those models into dependable, automated monitoring pipelines.',
    logos: [
      { Icon: SiPytorch, name: 'PyTorch', color: '#EE4C2C' },
      { Icon: SiUltralytics, name: 'YOLO (Ultralytics)', color: '#111F68' },
      { Icon: SiOpencv, name: 'OpenCV', color: '#5C3EE8' },
      { Icon: SiMediapipe, name: 'MediaPipe', color: '#0097A7' },
      { Icon: SiPython, name: 'Python', color: '#3776AB' },
    ],
  },
  {
    title: 'DevOps & CI/CD',
    text: 'I automate the path from commit to production with Docker, Kubernetes, Jenkins and GitHub Actions, building CI/CD pipelines with automated checks and SonarQube quality gates, so every release ships safely, consistently and repeatably.',
    logos: [
      { Icon: SiDocker, name: 'Docker', color: '#2496ED' },
      { Icon: SiKubernetes, name: 'Kubernetes', color: '#326CE5' },
      { Icon: SiJenkins, name: 'Jenkins', color: '#D24939' },
      { Icon: SiGithubactions, name: 'GitHub Actions', color: '#2088FF' },
      { Icon: SiSonarqubeserver, name: 'SonarQube', color: '#4E9BCD' },
    ],
  },
  {
    title: 'Cloud Infrastructure (AWS)',
    text: 'I design and provision secure, scalable infrastructure on AWS with Terraform as code: VPC networking, EC2 Auto Scaling and S3 storage, all built on a solid Linux and Bash scripting foundation. Every environment is reproducible, versioned and easy to change.',
    logos: [
      { Icon: FaAws, name: 'AWS', color: '#FF9900' },
      { Icon: SiTerraform, name: 'Terraform', color: '#844FBA' },
      { Icon: SiLinux, name: 'Linux', color: '#111111' },
      { Icon: SiGnubash, name: 'Bash', color: '#4EAA25' },
      { Icon: SiGit, name: 'Git', color: '#F05032' },
    ],
  },
];

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <h2 className="heading">About <span className="text-accent">Me</span></h2>
        <h3>Software Engineer · Full-Stack · Cloud · AI</h3>

        <div className="about-intro">
          <p>
            I'm a <strong>Software Engineer</strong> who builds complete, production-grade products,
            from the interface a user touches to the infrastructure it runs on. My work sits where
            <strong> full-stack development</strong>, <strong>cloud &amp; DevOps</strong> and
            <strong> applied AI</strong> meet.
          </p>
          <p>
            I enjoy taking an idea from an empty repository to a deployed, monitored system: designing
            APIs and data models, crafting responsive front-ends, containerising services, automating
            CI/CD pipelines and provisioning infrastructure as code on AWS. On the AI side, I train and
            fine-tune deep learning models for computer vision and integrate them into real-time applications.
          </p>
          <p>
            I care about clean, maintainable code, measurable performance and shipping reliably, and I'm
            always learning the next tool that helps teams move faster. These are the four areas I focus on:
          </p>
        </div>

        <div className="about-pillars">
          {PILLARS.map(({ title, text, logos }) => (
            <div className="pillar" key={title}>
              <div className="pillar-logos">
                {logos.map(({ Icon, name, color }) => (
                  <span key={name} title={name} aria-label={name} style={{ color }}>
                    <Icon />
                  </span>
                ))}
              </div>
              <div className="pillar-body">
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
