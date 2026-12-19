import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMic, LuMicOff, LuSend, LuSparkles, LuX } from 'react-icons/lu';
import { getRecruiterAnswer, QUICK_PROMPTS } from '../data/recruiterAnswers';

interface RecruiterChatProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

interface Message {
  author: 'user' | 'assistant';
  content: string;
}

interface SpeechRecognitionResultEvent extends Event {
  results: SpeechRecognitionResultList;
}
interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  start: () => void;
  stop: () => void;
}
interface SpeechRecognitionConstructor {
  new (): SpeechRecognitionInstance;
}
declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

const RecruiterChat = ({ open, onOpen, onClose }: RecruiterChatProps) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const speechSupported = typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => () => recognitionRef.current?.stop(), []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);
  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  const toggleVoice = () => {
    if (!speechSupported) return;
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return;
    const recognition = new Recognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join(' ');
      setInput((cur) => `${cur}${cur ? ' ' : ''}${transcript}`);
    };
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };
    recognition.onerror = recognition.onend;
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const ask = (question: string) => {
    const q = question.trim();
    if (!q || typing) return;
    setMessages((cur) => [...cur, { author: 'user', content: q }]);
    setInput('');
    setTyping(true);
    window.setTimeout(() => {
      setMessages((cur) => [...cur, { author: 'assistant', content: getRecruiterAnswer(q) }]);
      setTyping(false);
    }, 550);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button type="button" className="chat-fab" onClick={onOpen} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} aria-label="Open recruiter assistant">
            <LuSparkles size={18} aria-hidden />
            <span>Ask about Komal</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            className="chat card"
            role="dialog"
            aria-labelledby="chat-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(e) => e.key === 'Escape' && onClose()}
          >
            <header className="chat__head">
              <img src="/Images/komal-256.jpg" alt="" width={36} height={36} />
              <div>
                <h2 id="chat-title">Recruiter assistant</h2>
                <p className="muted">Instant answers from Komal’s résumé</p>
              </div>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close recruiter assistant">
                <LuX size={17} />
              </button>
            </header>

            <div className="chat__list" ref={listRef} aria-live="polite">
              <p className="bubble bubble--assistant">Hi! Ask me anything about Komal’s experience, skills, or availability for jobs and freelance work.</p>
              {messages.map((m, i) => (
                <motion.p key={i} className={`bubble bubble--${m.author}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  {m.content}
                </motion.p>
              ))}
              {typing && (
                <p className="bubble bubble--assistant bubble--typing" aria-label="Assistant is typing">
                  <i />
                  <i />
                  <i />
                </p>
              )}
            </div>

            <div className="chat__foot">
              <div className="chat__prompts">
                {QUICK_PROMPTS.map((p) => (
                  <button key={p} type="button" onClick={() => ask(p)}>
                    {p}
                  </button>
                ))}
              </div>
              <form onSubmit={submit} className="chat__form">
                <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question…" aria-label="Question for recruiter assistant" />
                {speechSupported && (
                  <button type="button" className={`icon-btn ${isListening ? 'is-on' : ''}`} onClick={toggleVoice} aria-label={isListening ? 'Stop voice input' : 'Start voice input'}>
                    {isListening ? <LuMicOff size={16} /> : <LuMic size={16} />}
                  </button>
                )}
                <button type="submit" className="icon-btn icon-btn--accent" aria-label="Send question">
                  <LuSend size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default RecruiterChat;
