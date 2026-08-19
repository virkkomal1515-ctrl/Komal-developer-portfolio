import { useEffect, useRef, useState, type FormEvent } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { alpha, Box, Button, IconButton, Modal, Stack, TextField, Typography } from '@mui/material';
import { EXPERIENCES, PERSONAL_INFO } from '../data/portfolioData';

interface RecruiterChatProps { open: boolean; onClose: () => void; }
interface Message { author: 'user' | 'assistant'; content: string; }
interface SpeechRecognitionResultEvent extends Event { results: SpeechRecognitionResultList; }
interface SpeechRecognitionInstance { continuous: boolean; interimResults: boolean; lang: string; onend: (() => void) | null; onerror: (() => void) | null; onresult: ((event: SpeechRecognitionResultEvent) => void) | null; start: () => void; stop: () => void; }
interface SpeechRecognitionConstructor { new (): SpeechRecognitionInstance; }
declare global { interface Window { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor; } }
const quickPrompts = ["What's their strongest skill?", 'Tell me about performance work', 'Do they have AI experience?', 'How do I get in touch?'];

const getRecruiterAnswer = (question: string) => {
  const input = question.toLowerCase();
  const experience = EXPERIENCES[0];
  if (/(contact|touch|email|phone|reach)/.test(input)) return `You can contact ${PERSONAL_INFO.name} at ${PERSONAL_INFO.email} or ${PERSONAL_INFO.phone}.`;
  if (/(performance|fast|load|speed)/.test(input)) return 'Komal improved frontend performance by 60% while building responsive enterprise PWAs. Her resume highlights code splitting, rendering strategy, caching, Core Web Vitals, and bundle optimization.';
  if (/(ai|azure|openai|copilot)/.test(input)) return 'Yes. Her portfolio focus includes Azure OpenAI, product copilots, workflow automation, prompt design, contextual UX, and human-in-the-loop patterns.';
  if (/(skill|stack|technology|tech)/.test(input)) return 'Her strongest area is frontend development: React.js, TypeScript, Material UI, responsive UX, accessibility, state management, Jest, React Testing Library, PWA delivery, and REST API integration.';
  if (/(experience|role|emerson|work)/.test(input)) return `${PERSONAL_INFO.name} has ${PERSONAL_INFO.experienceYears} of frontend experience. Most recently she worked as ${experience.role} at ${experience.company}, building responsive React modules for enterprise PWA workflows serving 20K+ users.`;
  if (/(available|availability|hire)/.test(input)) return 'Komal is open to frontend roles. The best next step is to email her with the role, stack, and the hardest product problem on the roadmap.';
  return 'Komal is a frontend developer focused on scalable enterprise interfaces, performance, accessibility, testing, and AI-integrated workflows. Ask me about her experience, stack, performance work, or contact details.';
};

const RecruiterChat = ({ open, onClose }: RecruiterChatProps) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const speechRecognitionSupported = typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => () => { recognitionRef.current?.stop(); }, []);

  const toggleVoiceInput = () => {
    if (!speechRecognitionSupported) return;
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
      const transcript = Array.from(event.results).map((result) => result[0].transcript).join(' ');
      setInput((current) => `${current}${current ? ' ' : ''}${transcript}`);
    };
    recognition.onend = () => { setIsListening(false); recognitionRef.current = null; };
    recognition.onerror = () => { setIsListening(false); recognitionRef.current = null; };
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const ask = (question: string) => {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;
    setMessages((current) => [...current, { author: 'user', content: trimmedQuestion }, { author: 'assistant', content: getRecruiterAnswer(trimmedQuestion) }]);
    setInput('');
  };
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); ask(input); };
  return <Modal open={open} onClose={onClose} aria-labelledby="recruiter-assistant-title" aria-describedby="recruiter-assistant-description" slotProps={{ backdrop: { sx: { backgroundColor: (theme) => alpha(theme.palette.common.black, theme.palette.mode === 'dark' ? 0.28 : 0.16), backdropFilter: 'blur(2px)' } } }}>
    <Box sx={{ position: 'fixed', right: { xs: 12, sm: 'clamp(24px, 6vw, 112px)' }, bottom: { xs: 12, sm: 5 }, width: { xs: 'calc(100vw - 24px)', sm: 448 }, height: { xs: 'min(600px, calc(100dvh - 24px))', sm: 600 }, display: 'flex', flexDirection: 'column', outline: 0, overflow: 'hidden', border: '1px solid', borderColor: 'primary.main', borderRadius: { xs: 3, sm: 4 }, backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#252f3d' : '#fff', color: 'text.primary', boxShadow: (theme) => `0 0 0 1px ${alpha(theme.palette.primary.main, 0.18)}, 0 28px 80px ${alpha(theme.palette.common.black, theme.palette.mode === 'dark' ? 0.46 : 0.24)}, 0 0 32px ${alpha(theme.palette.primary.main, 0.12)}` }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4, px: 2, py: 1.7, borderBottom: '1px solid', borderColor: 'divider' }}><Box aria-hidden sx={{ width: 36, height: 36, display: 'grid', placeItems: 'center', borderRadius: '50%', backgroundColor: 'primary.main', color: 'primary.contrastText', fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.8rem', fontWeight: 700 }}>AI</Box><Box sx={{ minWidth: 0, flex: 1 }}><Typography component="h2" id="recruiter-assistant-title" sx={{ fontSize: '0.88rem', fontWeight: 700 }}>Recruiter assistant</Typography><Typography sx={{ mt: 0.25, color: 'text.secondary', fontSize: '0.73rem' }}>Ask about experience, stack or availability</Typography></Box><IconButton aria-label="Close recruiter assistant" onClick={onClose} sx={{ color: 'text.primary', width: 36, height: 36 }}><CloseIcon sx={{ fontSize: 20 }} /></IconButton></Box>
      <Stack id="recruiter-assistant-description" spacing={1.4} sx={{ flex: 1, overflowY: 'auto', p: 2, '&::-webkit-scrollbar': { width: 6 } }}><MessageBubble author="assistant">Hi — I&apos;m Komal&apos;s recruiter assistant. Ask me about their enterprise experience, projects, or availability.</MessageBubble>{messages.map((message, index) => <MessageBubble key={`${message.author}-${index}`} author={message.author}>{message.content}</MessageBubble>)}</Stack>
      <Box sx={{ p: 1.75, borderTop: '1px solid', borderColor: 'divider' }}><Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.9, mb: 1.35 }}>{quickPrompts.map((prompt) => <Button key={prompt} variant="outlined" size="small" onClick={() => ask(prompt)} sx={{ minHeight: 30, px: 1.25, py: 0.4, borderColor: 'divider', color: 'text.secondary', fontSize: '0.69rem', fontWeight: 500, '&:hover': { borderColor: 'primary.main', color: 'primary.main', backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.06) } }}>{prompt}</Button>)}</Box><Box component="form" onSubmit={submit} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><TextField fullWidth size="small" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about experience, stack, availability..." slotProps={{ htmlInput: { 'aria-label': 'Question for recruiter assistant' } }} sx={{ '& .MuiOutlinedInput-root': { height: 44, borderRadius: 99, color: 'text.primary', backgroundColor: (theme) => alpha(theme.palette.background.default, theme.palette.mode === 'dark' ? 0.56 : 0.72), fontSize: '0.78rem', '& fieldset': { borderColor: 'divider' }, '&:hover fieldset': { borderColor: 'text.secondary' }, '&.Mui-focused fieldset': { borderColor: 'primary.main' } }, '& input::placeholder': { color: 'text.secondary', opacity: 1 } }} /><IconButton type="button" aria-label={isListening ? 'Stop voice input' : 'Start voice input'} disabled={!speechRecognitionSupported} onClick={toggleVoiceInput} sx={{ width: 44, height: 44, color: isListening ? 'primary.contrastText' : 'text.primary', bgcolor: isListening ? 'primary.main' : 'action.hover', '&:hover': { bgcolor: isListening ? 'primary.main' : 'action.selected', transform: 'translateY(-1px)' } }}>{isListening ? <MicOffIcon sx={{ fontSize: 20 }} /> : <MicIcon sx={{ fontSize: 20 }} />}</IconButton><IconButton type="submit" aria-label="Send question" sx={{ width: 44, height: 44, bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main', transform: 'translateY(-1px)' } }}><SendRoundedIcon sx={{ fontSize: 20 }} /></IconButton></Box></Box>
    </Box>
  </Modal>;
};

const MessageBubble = ({ author, children }: { author: Message['author']; children: string }) => <Box sx={{ alignSelf: author === 'user' ? 'flex-end' : 'flex-start', maxWidth: '92%', px: 1.4, py: 1.15, borderRadius: author === 'user' ? '14px 14px 3px 14px' : '14px 14px 14px 3px', backgroundColor: author === 'user' ? (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.18 : 0.12) : (theme) => alpha(theme.palette.text.primary, theme.palette.mode === 'dark' ? 0.04 : 0.035), color: 'text.primary', fontSize: '0.87rem', lineHeight: 1.55 }}>{children}</Box>;
export default RecruiterChat;
