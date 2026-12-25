import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuArrowUpRight, LuCheck, LuCopy, LuDownload, LuGithub, LuLinkedin, LuMail, LuMessageCircle, LuPhone } from 'react-icons/lu';
import { HAS_LINKEDIN, PERSONAL_INFO } from '../data/portfolioData';
import Reveal from './Reveal';

type Intent = 'job' | 'freelance' | 'hello';

const INTENTS: Array<{ id: Intent; label: string; subject: string }> = [
  { id: 'job', label: 'A full-time role', subject: 'Job opportunity' },
  { id: 'freelance', label: 'A freelance project', subject: 'Freelance project' },
  { id: 'hello', label: 'Just saying hi', subject: 'Hello' },
];

const BUDGETS = ['< ₹50k', '₹50k – 1.5L', '₹1.5L+', 'Not sure yet'];
const MIN_MESSAGE = 10;

const Contact = () => {
  const [intent, setIntent] = useState<Intent>('job');
  const [budget, setBudget] = useState(BUDGETS[3]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<'email' | 'message' | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const current = INTENTS.find((i) => i.id === intent)!;
  const subject = `${current.subject} — from ${name.trim()}`;
  const body = [`Hi Komal,`, '', message.trim(), '', intent === 'freelance' ? `Budget: ${budget}` : '', `— ${name.trim()}`]
    .filter((l, idx, arr) => l !== '' || arr[idx - 1] !== '')
    .join('\n');

  // Opens the visitor's email client with a pre-filled message — works on any static host with no backend.
  // Not everyone has an email app set up, so the address and message are also offered to copy.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (message.trim().length < MIN_MESSAGE) next.message = `Please write at least ${MIN_MESSAGE} characters (${message.trim().length} so far).`;
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.message) return messageRef.current?.focus();
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSending(true);
    setSent(true);
    later(() => setSending(false), 3000);
  };

  const copy = async (what: 'email' | 'message') => {
    const text = what === 'email' ? PERSONAL_INFO.email : `Subject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      window.prompt('Copy this:', text);
    }
    setCopied(what);
    later(() => setCopied(null), 2000);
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
              {HAS_LINKEDIN && (
                <li>
                  <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <LuLinkedin size={17} aria-hidden /> LinkedIn
                  </a>
                </li>
              )}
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

          <form className="contact__form" onSubmit={submit} noValidate>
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

            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                ref={nameRef}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && (
                <span id="contact-name-error" className="field__error">
                  {errors.name}
                </span>
              )}
            </div>
            <div className="field">
              <label htmlFor="contact-message">{intent === 'job' ? 'Role & company' : intent === 'freelance' ? 'What do you need built?' : 'Message'}</label>
              <textarea
                id="contact-message"
                ref={messageRef}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                minLength={MIN_MESSAGE}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-hint contact-message-error' : 'contact-message-hint'}
              />
              <span id="contact-message-hint" className="field__hint">
                At least {MIN_MESSAGE} characters.
              </span>
              {errors.message && (
                <span id="contact-message-error" className="field__error">
                  {errors.message}
                </span>
              )}
            </div>
            <button type="submit" className="btn contact__submit" disabled={sending}>
              {sending ? <LuCheck size={16} aria-hidden /> : null}
              {sending ? 'Opening your email app…' : sent ? 'Send again' : 'Send message'} {!sending && <LuArrowUpRight size={16} aria-hidden />}
            </button>
            <div role="status" aria-live="polite">
              {sent && (
                <div className="contact__fallback">
                  <p>Your email app should open with the message ready to send. Nothing opened? Copy it and email me directly:</p>
                  <div className="contact__fallback-actions">
                    <button type="button" className="btn btn--ghost" onClick={() => copy('email')}>
                      {copied === 'email' ? <LuCheck size={15} aria-hidden /> : <LuCopy size={15} aria-hidden />} {copied === 'email' ? 'Copied' : PERSONAL_INFO.email}
                    </button>
                    <button type="button" className="btn btn--ghost" onClick={() => copy('message')}>
                      {copied === 'message' ? <LuCheck size={15} aria-hidden /> : <LuCopy size={15} aria-hidden />} {copied === 'message' ? 'Copied' : 'Copy message'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
