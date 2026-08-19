import { Box, Button, Container, Stack, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { PERSONAL_INFO } from '../data/portfolioData';

const ContactCTA = () => <Box component="section" id="contact" sx={{ pt: { xs: 7, md: 10 }, pb: 3 }}>
  <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
    <Box sx={{ position: 'relative', borderRadius: 5, border: '1px solid', borderColor: 'divider', background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(180deg, rgba(17, 28, 48, 0.96), rgba(11, 19, 43, 0.96))' : 'linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(244, 247, 246, 0.96))', boxShadow: (theme) => `0 22px 60px ${theme.palette.mode === 'dark' ? 'rgba(0, 168, 150, 0.12)' : 'rgba(0, 168, 150, 0.08)'}`, px: { xs: 2.5, md: 4 }, py: { xs: 3, md: 4 }, overflow: 'hidden' }}>
      <Stack spacing={3} sx={{ position: 'relative', zIndex: 1 }}>
        <Box><Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: '-0.05em', maxWidth: 760 }}>Let&apos;s build a thoughtful frontend experience.</Typography><Typography sx={{ mt: 1, color: 'text.secondary', maxWidth: 650 }}>Email or WhatsApp is the quickest way to start a conversation about a role, project, or collaboration.</Typography></Box>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" component="a" href={`mailto:${PERSONAL_INFO.email}`} startIcon={<EmailIcon />} sx={{ background: 'linear-gradient(135deg, #00A896 0%, #00B4D8 100%)', px: 2.2 }}>{PERSONAL_INFO.email}</Button>
          <Button component="a" href={PERSONAL_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" variant="outlined" startIcon={<WhatsAppIcon />} sx={{ borderColor: 'divider', color: 'text.primary', px: 2.2 }}>Message on WhatsApp</Button>
          <Button component="a" href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" variant="outlined" endIcon={<LinkedInIcon />} sx={{ borderColor: 'divider', color: 'text.primary', px: 2.2 }}>LinkedIn</Button>
          <Button component="a" href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer" variant="outlined" endIcon={<GitHubIcon />} sx={{ borderColor: 'divider', color: 'text.primary', px: 2.2 }}>GitHub</Button>
        </Stack>
      </Stack>
    </Box>
    <Box component="footer" sx={{ mt: 3, pt: 2.5, borderTop: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, justifyContent: 'space-between', alignItems: { sm: 'center' } }}>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>© {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React.</Typography>
      <Stack component="nav" aria-label="Footer navigation" direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}><Typography component="a" href="#top" variant="body2" sx={{ color: 'text.secondary' }}>Home</Typography><Typography component="a" href="#projects" variant="body2" sx={{ color: 'text.secondary' }}>Projects</Typography><Typography component="a" href="#experience" variant="body2" sx={{ color: 'text.secondary' }}>Experience</Typography><Typography component="a" href="#contact" variant="body2" sx={{ color: 'text.secondary' }}>Contact</Typography></Stack>
    </Box>
  </Container>
</Box>;

export default ContactCTA;
