import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import RoleCard from './RoleCard';

const Hero = () => {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h3>Hi, It's Me</h3>
        <h1>I'm <span className="text-accent">Muhammad Umar Raza</span></h1>
        <h2 className="animated-text">And I'm a</h2>
        <RoleCard />

        <p>
          A passionate Software Engineer specializing in the <strong>MERN Stack</strong>,{' '}
          <strong>Cloud & DevOps</strong> (AWS, Docker, Terraform), and{' '}
          <strong>AI & Computer Vision</strong>. I build scalable full-stack applications,
          deploy production-grade cloud infrastructure, and engineer intelligent systems
          that solve real problems.
        </p>

        <div className="home-sci">
          <a href="https://github.com/umarraza78" target="_blank" rel="noreferrer" title="GitHub" className="sci-github">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/mumarraza789/" target="_blank" rel="noreferrer" title="LinkedIn" className="sci-linkedin">
            <FaLinkedin />
          </a>
          <a href="mailto:umarraza.se@gmail.com" title="Email" className="sci-gmail">
            {/* Multicolour Gmail mark */}
            <svg viewBox="52 42 88 66" aria-hidden="true">
              <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
              <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
              <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
              <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
              <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
            </svg>
          </a>
        </div>

        {/* CV Buttons */}
        <div className="hero-cv-btns">
          <a
            href="/Finalassociate.pdf"
            download="Muhammad_Umar_Raza_CV.pdf"
            className="hero-cv-btn hero-cv-btn--download"
          >
            ⬇ Download CV
          </a>
          <a
            href="/Finalassociate.pdf"
            target="_blank"
            rel="noreferrer"
            className="hero-cv-btn hero-cv-btn--view"
          >
            👁 View CV
          </a>
        </div>
      </div>

      <div className="home-imgHover home-imgHover--cutout">
        <img src="/mypic-cutout.webp" alt="Muhammad Umar Raza" />
      </div>
    </section>
  );
};

export default Hero;