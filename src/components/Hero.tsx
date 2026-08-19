import { useEffect, useState } from 'react';
import { Box, Button, Container, IconButton, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { PERSONAL_INFO } from '../data/portfolioData';

const stats = [{ value: '3+', label: 'YEARS ENTERPRISE EXP' }, { value: '20K+', label: 'USERS SERVED' }, { value: '60%', label: 'PERFORMANCE BOOST' }, { value: '92%', label: 'TEST COVERAGE' }];
const proofPoints = [{ symbol: '◇', title: 'Design systems', detail: 'Token-driven UI adopted by 11 teams' }, { symbol: '△', title: 'Performance', detail: 'Budgets gated in CI, LCP under 1.6s' }, { symbol: '●', title: 'TDD', detail: '92% coverage on core packages' }];
const roles = ['Frontend Developer', 'ReactJS Developer', 'Python Developer', 'MERN Stack Developer'];
interface HeroProps { onOpenChat?: () => void; }

export const Hero = ({ onOpenChat }: HeroProps) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState('');

  useEffect(() => {
    const activeRole = roles[roleIndex];
    let characterIndex = 0;
    let deleting = false;
    let timer: number;

    const animate = () => {
      if (!deleting) {
        characterIndex += 1;
        setRoleText(activeRole.slice(0, characterIndex));
        if (characterIndex === activeRole.length) deleting = true;
      } else {
        characterIndex -= 1;
        setRoleText(activeRole.slice(0, characterIndex));
        if (characterIndex === 0) {
          setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
          return;
        }
      }

      timer = window.setTimeout(animate, deleting ? 55 : characterIndex === activeRole.length ? 1800 : 85);
    };

    timer = window.setTimeout(animate, 85);
    return () => window.clearTimeout(timer);
  }, [roleIndex]);

  return <Box component="section" id="about" sx={{ position: 'relative', pt: { xs: 10, md: 14 }, pb: { xs: 6, md: 8 }, zIndex: 1 }}>
  <Container maxWidth="xl" sx={{ px: { xs: 2.5, md: 3 } }}>
    <Stack spacing={{ xs: 4, md: 5 }} sx={{ maxWidth: 1120 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.25fr) minmax(260px, 0.75fr)' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
        <Stack spacing={{ xs: 2.5, md: 3 }}>

          <Typography component="h1" sx={{ fontSize: { xs: '2.65rem', sm: '3.85rem', md: '4.5rem' }, letterSpacing: '-0.052em', lineHeight: 1.05, fontWeight: 700 }}>
            <Box component="span" sx={{ display: 'block' }}>Hello, I&apos;m</Box>
            <Box component="span" sx={{ display: 'block', color: 'primary.main' }}>{PERSONAL_INFO.name}</Box>
          </Typography>
          <Typography sx={{ fontSize: { xs: '1.25rem', md: '1.5rem' }, fontWeight: 700, lineHeight: 1.35 }}>I&apos;m a <Box component="span" aria-live="polite" sx={{ color: 'primary.main', display: 'inline-block', minWidth: { xs: 260, sm: 330 } }}>{roleText}<Box component="span" aria-hidden sx={{ display: 'inline-block', ml: 0.25, borderRight: '2px solid', borderColor: 'primary.main', height: '1em', verticalAlign: '-0.12em', animation: 'blink 0.9s step-end infinite', '@keyframes blink': { '50%': { opacity: 0 } } }} /></Box></Typography>
          <Typography sx={{ maxWidth: 655, color: 'text.secondary', fontSize: { xs: '1rem', md: '1.125rem' }, lineHeight: 1.7 }}>{PERSONAL_INFO.summary}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ alignItems: { sm: 'center' }, flexWrap: 'wrap' }}>
            <Button component="a" href="#projects" variant="contained" endIcon={<ArrowForwardIcon sx={{ fontSize: 17 }} />} sx={{ px: 3, bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main' } }}>View selected work</Button>
            {onOpenChat && <Button variant="outlined" onClick={onOpenChat} sx={{ px: 2.7 }}>Ask recruiter assistant</Button>}
            <Button component="a" href="/Komalpreet-Kaur-Resume.pdf" download="Komalpreet-Kaur-Resume.pdf" variant="outlined" startIcon={<DownloadOutlinedIcon sx={{ fontSize: 18 }} />} sx={{ px: 2.7 }}>Download résumé</Button>
            <Stack direction="row" spacing={1}><IconButton component="a" href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" sx={socialButtonSx}><GitHubIcon sx={{ fontSize: 18 }} /></IconButton><IconButton component="a" href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" sx={socialButtonSx}><LinkedInIcon sx={{ fontSize: 18 }} /></IconButton></Stack>
          </Stack>
        </Stack>
        <Box sx={{ display: 'grid', placeItems: 'center', order: { xs: -1, md: 0 } }}>
          <Box sx={{ width: { xs: 190, sm: 230, md: 290 }, aspectRatio: '1', display: 'grid', placeItems: 'center', p: { xs: 3, md: 4 }, borderRadius: '50%', border: '2px solid', borderColor: 'background.paper', background: (theme) => theme.palette.mode === 'dark' ? 'radial-gradient(circle, rgba(114,217,211,0.22), rgba(29,36,47,0.15) 68%)' : 'radial-gradient(circle, rgba(36,159,156,0.16), rgba(255,255,255,0.3) 68%)', boxShadow: (theme) => theme.palette.mode === 'dark' ? '0 24px 60px rgba(0,0,0,0.28)' : '0 24px 60px rgba(25,70,90,0.16)' }}>
            <Box component="img" src="/Images/Profile.jpeg" alt={`${PERSONAL_INFO.name} profile photo`} sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', border: '1px solid', borderColor: 'divider', backgroundColor: 'background.paper' }} />
          </Box>
        </Box>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }, gap: { xs: 1.5, md: 2 } }}>{stats.map((stat) => <Box key={stat.label} sx={surfaceCardSx}><Typography sx={{ color: 'primary.main', fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: { xs: '2rem', md: '2.25rem' }, letterSpacing: '-0.05em', lineHeight: 1 }}>{stat.value}</Typography><Typography sx={{ mt: 1, color: 'text.secondary', fontSize: '0.72rem', fontWeight: 600, letterSpacing: 0.25 }}>{stat.label}</Typography></Box>)}</Box>
      <Box component="ul" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 1.5, m: 0, p: 0, listStyle: 'none' }}>{proofPoints.map((point) => <Box component="li" key={point.title} sx={{ ...surfaceCardSx, display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 2 }}><Box component="span" aria-hidden sx={{ pt: 0.15, color: 'primary.main', fontSize: '0.72rem' }}>{point.symbol}</Box><Box><Typography sx={{ fontSize: '0.9rem', fontWeight: 700, lineHeight: 1.2 }}>{point.title}</Typography><Typography sx={{ mt: 0.45, color: 'text.secondary', fontSize: '0.82rem', lineHeight: 1.3 }}>{point.detail}</Typography></Box></Box>)}</Box>
    </Stack>
  </Container>
</Box>;
};

const socialButtonSx = { width: 48, height: 48, border: '1px solid', borderColor: 'divider', color: 'text.primary', backgroundColor: 'background.paper', '&:hover': { backgroundColor: 'background.paper', borderColor: 'primary.main' } };
const surfaceCardSx = { p: { xs: 2, md: 2.4 }, minHeight: { xs: 100, md: 102 }, border: '1px solid', borderColor: (theme: { palette: { primary: { main: string } } }) => `${theme.palette.primary.main}66`, borderRadius: 3, backgroundColor: 'background.paper', backdropFilter: 'blur(12px)', boxShadow: '0 12px 32px rgba(0, 0, 0, 0.13), 0 0 22px rgba(114, 217, 211, 0.1)', transition: 'transform .2s ease, border-color .2s ease, box-shadow .2s ease', '&:hover': { transform: 'translateY(-3px)', borderColor: 'primary.main', boxShadow: '0 16px 34px rgba(0, 0, 0, 0.18), 0 0 26px rgba(114, 217, 211, 0.2)' } };
export default Hero;
