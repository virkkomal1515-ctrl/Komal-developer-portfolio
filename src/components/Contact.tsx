import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuArrowUpRight, LuCheck, LuDownload, LuGithub, LuLinkedin, LuMail, LuMessageCircle, LuPhone } from 'react-icons/lu';
import { PERSONAL_INFO } from '../data/portfolioData';
import Reveal from './Reveal';

type Intent = 'job' | 'freelance' | 'hello';

const INTENTS: Array<{ id: Intent; label: string; subject: string }> = [
  { id: 'job', label: 'A full-time role', subject: 'Job opportunity' },
  { id: 'freelance', label: 'A freelance project', subject: 'Freelance project' },
  { id: 'hello', label: 'Just saying hi', subject: 'Hello' },
];

const BUDGETS = ['< ₹50k', '₹50k – 1.5L', '₹1.5L+', 'Not sure yet'];

const Contact = () => {
  const [intent, setIntent] = useState<Intent>('job');
  const [budget, setBudget] = useState(BUDGETS[3]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  // Opens the visitor's email client with a pre-filled message — works on any static host with no backend.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || message.trim().length < 10) {
      setError('Please add your name and a short message (10+ characters).');
      return;
    }
    setError('');
    const current = INTENTS.find((i) => i.id === intent)!;
    const body = [`Hi Komal,`, '', message.trim(), '', intent === 'freelance' ? `Budget: ${budget}` : '', `— ${name.trim()}`].filter((l, idx, arr) => l !== '' || arr[idx - 1] !== '').join('\n');
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(`${current.subject} — from ${name.trim()}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__wrap card">
          <div className="contact__intro">
            <span className="eyebrow">Contact</span>
            <h2 id="contact-title" className="h-display">
              Let’s build something <span className="serif accent">good</span>.
            </h2>
            <p className="lead">I reply within a day. Hiring for a React / frontend role, or have a project in mind? Tell me a little about it.</p>
            <ul className="contact__links">
              <li>
                <a href={`mailto:${PERSONAL_INFO.email}`}>
                  <LuMail size={17} aria-hidden /> {PERSONAL_INFO.email}
                </a>
              </li>
              <li>
                <a href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`}>
                  <LuPhone size={17} aria-hidden /> {PERSONAL_INFO.phone}
                </a>
              </li>
              <li>
                <a href={PERSONAL_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <LuMessageCircle size={17} aria-hidden /> WhatsApp
                </a>
              </li>
              <li>
                <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <LuLinkedin size={17} aria-hidden /> LinkedIn
                </a>
              </li>
              <li>
                <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
                  <LuGithub size={17} aria-hidden /> GitHub
                </a>
              </li>
              <li>
                <a href={PERSONAL_INFO.resumeUrl} download="Komal-Preet-Kaur-Resume.pdf">
                  <LuDownload size={17} aria-hidden /> Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>

          <form className="contact__form" onSubmit={submit} noValidate aria-describedby={error ? 'contact-error' : undefined}>
            <fieldset className="pills">
              <legend>I’m reaching out about</legend>
              {INTENTS.map((i) => (
                <label key={i.id} className={intent === i.id ? 'is-active' : undefined}>
                  <input type="radio" name="intent" value={i.id} checked={intent === i.id} onChange={() => setIntent(i.id)} />
                  {i.label}
                </label>
              ))}
            </fieldset>

            <AnimatePresence initial={false}>
              {intent === 'freelance' && (
                <motion.fieldset className="pills" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                  <legend>Rough budget</legend>
                  {BUDGETS.map((b) => (
                    <label key={b} className={budget === b ? 'is-active' : undefined}>
                      <input type="radio" name="budget" value={b} checked={budget === b} onChange={() => setBudget(b)} />
                      {b}
                    </label>
                  ))}
                </motion.fieldset>
              )}
            </AnimatePresence>

            <label className="field">
              <span>Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </label>
            <label className="field">
              <span>{intent === 'job' ? 'Role & company' : intent === 'freelance' ? 'What do you need built?' : 'Message'}</span>
              <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} required />
            </label>
            {error && (
              <p id="contact-error" className="field__error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn contact__submit">
              {sent ? <LuCheck size={16} aria-hidden /> : null}
              {sent ? 'Opening your email app…' : 'Send message'} {!sent && <LuArrowUpRight size={16} aria-hidden />}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
