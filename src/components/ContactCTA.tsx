import { Box, Button, Container, Stack, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import { PERSONAL_INFO } from '../data/portfolioData';

const ContactCTA = () => {
  return (
    <Box component="section" id="contact" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            position: 'relative',
            borderRadius: 5,
            border: '1px solid',
            borderColor: 'divider',
            background: (theme) =>
              theme.palette.mode === 'dark'
                ? 'linear-gradient(180deg, rgba(17, 28, 48, 0.96), rgba(11, 19, 43, 0.96))'
                : 'linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(244, 247, 246, 0.96))',
            boxShadow: (theme) => `0 22px 60px ${theme.palette.mode === 'dark' ? 'rgba(0, 168, 150, 0.12)' : 'rgba(0, 168, 150, 0.08)'}`,
            px: { xs: 2.5, md: 4 },
            py: { xs: 3, md: 4 },
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: '0 auto auto 0',
              width: '100%',
              height: 120,
              background: 'radial-gradient(circle at top, rgba(0, 168, 150, 0.18), transparent 70%)',
              pointerEvents: 'none',
            },
          }}
        >
          <Stack spacing={3} sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: '-0.05em', maxWidth: 760 }}>
              Hiring for a frontend role that needs architecture, not just screens?
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                component="a"
                href={`mailto:${PERSONAL_INFO.email}`}
                startIcon={<EmailIcon />}
                sx={{ background: 'linear-gradient(135deg, #00A896 0%, #00B4D8 100%)', px: 2.2 }}
              >
                {PERSONAL_INFO.email}
              </Button>
              <Button
                variant="outlined"
                endIcon={<LinkedInIcon />}
                sx={{ borderColor: 'divider', color: 'text.primary', px: 2.2 }}
              >
                LinkedIn ↗
              </Button>
              <Button
                component="a"
                href="https://github.com/virk-komal1515"
                target="_blank"
                rel="noreferrer"
                variant="outlined"
                endIcon={<GitHubIcon />}
                sx={{ borderColor: 'divider', color: 'text.primary', px: 2.2 }}
              >
                GitHub ↗
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactCTA;
