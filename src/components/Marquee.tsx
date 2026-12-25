import { MARQUEE } from '../data/portfolioData';

/** Infinite, pause-on-hover tech strip. Pure CSS animation; content duplicated for a seamless loop. */
const Marquee = () => (
  <div className="marquee" aria-label="Technologies I work with">
    <ul className="marquee__track">
      {[...MARQUEE, ...MARQUEE].map((item, i) => (
        <li key={`${item}-${i}`} aria-hidden={i >= MARQUEE.length ? true : undefined}>
          <span>{item}</span>
          <span className="marquee__star" aria-hidden>
            ✳
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export default Marquee;
