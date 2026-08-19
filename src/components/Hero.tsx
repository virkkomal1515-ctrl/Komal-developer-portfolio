import { Box, Button, Chip, Container, IconButton, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import BoltIcon from '@mui/icons-material/Bolt';

const stats = [
  { value: '3+', label: 'YEARS ENTERPRISE EXP' },
  { value: '20K+', label: 'USERS SERVED' },
  { value: '60%', label: 'PERFORMANCE BOOST' },
  { value: '92%', label: 'TEST COVERAGE' },
];

const proofPoints = [
  { symbol: '◆', title: 'Design systems', detail: 'Token-driven UI adopted by 11 teams' },
  { symbol: '▲', title: 'Performance', detail: 'Budgets gated in CI, LCP under 1.6s' },
  { symbol: '●', title: 'TDD', detail: '92% coverage on core packages' },
];

interface HeroProps {
  onOpenChat?: () => void;
}

export const Hero = ({ onOpenChat }: HeroProps) => (
  <Box component="section" id="work" sx={{ position: 'relative', pt: { xs: 7, md: 10 }, pb: { xs: 6, md: 8 }, zIndex: 1 }}>
    <Container maxWidth="xl" sx={{ px: { xs: 2.5, md: 2.5 } }}>
      <Stack spacing={{ xs: 3, md: 3.25 }} sx={{ alignItems: 'flex-start', maxWidth: 1120 }}>
        <Chip
          icon={<BoltIcon sx={{ fontSize: '15px !important' }} />}
          label="OPEN TO SENIOR FRONTEND ROLES"
          sx={{
            height: 32,
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: 'rgba(19, 29, 42, 0.62)',
            color: 'text.secondary',
            fontWeight: 500,
            letterSpacing: 0.3,
            fontSize: '0.73rem',
            '& .MuiChip-icon': { color: 'primary.main' },
          }}
        />

        <Typography
          component="h1"
          sx={{
            maxWidth: 820,
            fontSize: { xs: '2.65rem', sm: '3.85rem', md: '4.5rem' },
            letterSpacing: '-0.052em',
            lineHeight: 1.05,
            fontWeight: 700,
          }}
        >
          <Box component="span" sx={{ display: 'block' }}>Frontend architecture</Box>
          <Box component="span" sx={{ display: 'block' }}>for enterprise apps</Box>
          <Box component="span" sx={{ display: 'block', color: 'primary.main' }}>that stay fast at scale.</Box>
        </Typography>

        <Typography sx={{ maxWidth: 655, color: 'text.secondary', fontSize: { xs: '1rem', md: '1.125rem' }, lineHeight: 1.7 }}>
          3+ years shipping design systems, performance budgets and test-driven UI for Emerson&apos;s industrial software platforms — used daily by 20,000+ engineers across 40+ sites.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ alignItems: { sm: 'center' }, flexWrap: 'wrap' }}>
          <Button component="a" href="#projects" variant="contained" endIcon={<ArrowForwardIcon sx={{ fontSize: 17 }} />} sx={{ px: 3, bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main' } }}>
            View selected work
          </Button>
          {onOpenChat && (
            <Button variant="outlined" onClick={onOpenChat} sx={{ px: 2.7 }}>
              Ask recruiter assistant
            </Button>
          )}
          <Button component="a" href="/Komalpreet-Kaur-Resume.pdf" download="Komalpreet-Kaur-Resume.pdf" variant="outlined" startIcon={<DownloadOutlinedIcon sx={{ fontSize: 18 }} />} sx={{ px: 2.7 }}>
            Download résumé
          </Button>
          <Stack direction="row" spacing={1}>
            <IconButton component="a" href="https://github.com/virk-komal1515" target="_blank" rel="noreferrer" aria-label="GitHub profile" sx={socialButtonSx}><GitHubIcon sx={{ fontSize: 18 }} /></IconButton>
            <IconButton component="a" href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" sx={socialButtonSx}><LinkedInIcon sx={{ fontSize: 18 }} /></IconButton>
          </Stack>
        </Stack>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }, gap: { xs: 1.5, md: 2 }, width: '100%', pt: { xs: 2, md: 3 } }}>
          {stats.map((stat) => (
            <Box key={stat.label} sx={surfaceCardSx}>
              <Typography sx={{ color: 'primary.main', fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: { xs: '2rem', md: '2.25rem' }, letterSpacing: '-0.05em', lineHeight: 1 }}>{stat.value}</Typography>
              <Typography sx={{ mt: 1, color: 'text.secondary', fontSize: '0.72rem', fontWeight: 600, letterSpacing: 0.25 }}>{stat.label}</Typography>
            </Box>
          ))}
        </Box>

        <Box component="ul" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 1.5, width: '100%', m: 0, p: 0, listStyle: 'none' }}>
          {proofPoints.map((point) => (
            <Box component="li" key={point.title} sx={{ ...surfaceCardSx, display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 2 }}>
              <Box component="span" aria-hidden sx={{ pt: 0.15, color: 'primary.main', fontSize: '0.72rem' }}>{point.symbol}</Box>
              <Box>
                <Typography sx={{ fontSize: '0.9rem', fontWeight: 700, lineHeight: 1.2 }}>{point.title}</Typography>
                <Typography sx={{ mt: 0.45, color: 'text.secondary', fontSize: '0.82rem', lineHeight: 1.3 }}>{point.detail}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Stack>
    </Container>
  </Box>
);

const socialButtonSx = {
  width: 48,
  height: 48,
  border: '1px solid',
  borderColor: 'divider',
  color: 'text.primary',
  backgroundColor: 'rgba(19, 29, 42, 0.6)',
  '&:hover': { backgroundColor: 'background.paper', borderColor: 'primary.main' },
};

const surfaceCardSx = {
  p: { xs: 2, md: 2.4 },
  minHeight: { xs: 100, md: 102 },
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 3,
  backgroundColor: 'background.paper',
  backdropFilter: 'blur(12px)',
  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.13)',
};

export default Hero;
