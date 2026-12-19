import { LuArrowUp } from 'react-icons/lu';
import { PERSONAL_INFO } from '../data/portfolioData';

const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <p className="footer__big" aria-hidden>
        Komal<span className="serif accent">.</span>
      </p>
      <div className="footer__row">
        <span className="muted">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. Designed & built with React, TypeScript and Framer Motion.
        </span>
        <a href="#top" className="footer__top">
          Back to top <LuArrowUp size={14} aria-hidden />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
