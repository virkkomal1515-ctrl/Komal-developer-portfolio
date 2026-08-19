import { alpha, Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const phases = [
  {
    period: '2024–Present',
    role: 'Senior Frontend Engineer',
    location: 'Emerson · Remote',
    type: 'Enterprise systems',
    bullets: [
      'Shipped design system foundations for 40+ enterprise sites and unified the visual language across multiple product squads.',
      'Reduced initial page load times by 60% through code splitting, component-level optimizations and better data fetching patterns.',
      'Improved delivery confidence with high-signal UI tests and clear ownership for accessibility and regression coverage.',
    ],
    metrics: ['60% Faster initial load', '20K+ Daily users', '92% Unit test coverage'],
    tags: ['React', 'TypeScript', 'Design systems', 'Storybook', 'CI/CD'],
    active: true,
  },
  {
    period: '2023–2024',
    role: 'Frontend Engineer II',
    location: 'Emerson · Hybrid',
    type: 'Scale & reliability',
    bullets: [
      'Built resilient dashboard experiences for internal operations teams processing high-volume customer and field data.',
      'Partnered with PMs and API owners to redesign high-friction enterprise flows into lower-friction task-driven experiences.',
      'Introduced component-level performance checks and stable patterns for reusable interfaces across multiple business domains.',
    ],
    metrics: ['40% Faster task completion', '18+ Modules launched', '87% UI coverage'],
    tags: ['React', 'Material UI', 'REST APIs', 'Testing', 'Accessibility'],
    active: false,
  },
  {
    period: '2022–2023',
    role: 'Frontend Engineer',
    location: 'Emerson · On-site',
    type: 'Product foundations',
    bullets: [
      'Developed responsive interfaces and reusable UI patterns for enterprise portals used across product teams and regional sites.',
      'Cut support tickets by validating flows with customer feedback and better consistency in layout, state handling, and validation.',
      'Helped product squads standardize patterns and improve cross-team handoff quality while onboarding new features faster.',
    ],
    metrics: ['3.8s → 1.2s Load time', '30+ defects resolved', '4x faster iteration'],
    tags: ['JavaScript', 'UX patterns', 'PWA', 'Jest', 'API integrations'],
    active: false,
  },
];

const ExperienceTimeline = () => {
  const activeItem = phases.find((phase) => phase.active) ?? phases[0];

  return (
    <Box component="section" id="experience" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
        <Stack spacing={4}>
          <Box>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 2.2 }}>
              EXPERIENCE
            </Typography>
            <Typography variant="h3" sx={{ mt: 1.5, fontWeight: 800, letterSpacing: '-0.05em' }}>
              Three years at Emerson, three levels of ownership.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.6fr' },
              gap: 3,
              alignItems: 'stretch',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                position: 'relative',
                pl: { xs: 0, md: 1 },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: { xs: 8, md: 14 },
                  top: 8,
                  bottom: 8,
                  width: '2px',
                  background: 'linear-gradient(180deg, rgba(0, 168, 150, 0.2), rgba(0, 168, 150, 0.7), rgba(0, 168, 150, 0.2))',
                },
              }}
            >
              {phases.map((phase) => (
                <Box
                  key={phase.period}
                  sx={{
                    position: 'relative',
                    pl: { xs: 5, md: 7 },
                    py: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      left: { xs: 4, md: 8 },
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      background: phase.active ? 'linear-gradient(135deg, #00A896, #00B4D8)' : 'rgba(148, 163, 184, 0.2)',
                      border: '4px solid',
                      borderColor: phase.active ? 'rgba(0, 168, 150, 0.18)' : 'rgba(148,163,184,0.2)',
                      boxShadow: phase.active ? '0 0 0 8px rgba(0, 168, 150, 0.12)' : 'none',
                    }}
                  />
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.4 }}>
                    {phase.period}
                  </Typography>
                  <Typography variant="h6" sx={{ mt: 0.8, fontWeight: 700 }}>
                    {phase.role}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                background: (theme) =>
                  theme.palette.mode === 'dark'
                    ? 'rgba(17, 28, 48, 0.88)'
                    : 'rgba(255, 255, 255, 0.9)',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 4,
                px: { xs: 2.5, md: 3 },
                py: { xs: 2.5, md: 3 },
                boxShadow: (theme) => `0 24px 60px ${theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.24)' : 'rgba(15,23,42,0.08)'}`,
              }}
            >
              <Stack spacing={2.5}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.04em' }}>
                      {activeItem.role}
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      {activeItem.location}
                    </Typography>
                  </Box>
                  <Chip
                    label={activeItem.type}
                    sx={{
                      background: 'rgba(0, 168, 150, 0.08)',
                      color: 'primary.main',
                      border: '1px solid rgba(0, 168, 150, 0.18)',
                      fontWeight: 700,
                    }}
                  />
                </Box>

                <Box component="ul" sx={{ m: 0, pl: 3, color: 'text.primary', display: 'grid', gap: 1.2 }}>
                  {activeItem.bullets.map((bullet) => (
                    <Box component="li" key={bullet} sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                      <Typography variant="body1">{bullet}</Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' }, gap: 1.5 }}>
                  {activeItem.metrics.map((metric) => (
                    <Box
                      key={metric}
                      sx={{
                        px: 1.7,
                        py: 1.5,
                        borderRadius: 2,
                        background: (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.12 : 0.08),
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 800 }}>
                        {metric}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {activeItem.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        background: (theme) => (theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.03)'),
                        color: 'text.primary',
                        border: '1px solid',
                        borderColor: 'divider',
                        fontWeight: 700,
                      }}
                    />
                  ))}
                </Box>

                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    alignSelf: 'flex-start',
                    background: 'linear-gradient(135deg, #00A896 0%, #00B4D8 100%)',
                    boxShadow: '0 16px 28px rgba(0, 168, 150, 0.2)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #009883 0%, #0195B6 100%)',
                    },
                  }}
                >
                  See impact overview
                </Button>
              </Stack>
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default ExperienceTimeline;
