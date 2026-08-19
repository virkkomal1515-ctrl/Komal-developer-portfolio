import { useState } from 'react';
import { alpha, Box, Button, Container, Stack, Typography } from '@mui/material';

const tabs = ['Frontend', 'Performance', 'Testing / TDD', 'AI Integration'] as const;

type SkillTab = (typeof tabs)[number];

interface Skill {
  name: string;
  value: number;
}

const skillMap: Record<SkillTab, { description: string; skills: Skill[] }> = {
  Frontend: {
    description: 'Component architecture, state boundaries and design systems built to outlive a redesign.',
    skills: [
      { name: 'React 19 + TypeScript', value: 95 },
      { name: 'Design systems & tokens', value: 92 },
      { name: 'Tailwind / CSS architecture', value: 98 },
      { name: 'Accessibility (WCAG AA)', value: 88 },
    ],
  },
  Performance: {
    description: 'Server components, suspense boundaries, strict typing & modern optimization strategies.',
    skills: [
      { name: 'Code splitting & bundle', value: 92 },
      { name: 'PWA & offline patterns', value: 90 },
      { name: 'Core Web Vitals', value: 94 },
      { name: 'Performance auditing', value: 88 },
    ],
  },
  'Testing / TDD': {
    description: 'Keyboard-first, screen-reader tested robust validation and comprehensive coverage.',
    skills: [
      { name: 'Jest & React Testing', value: 94 },
      { name: 'TDD discipline', value: 92 },
      { name: 'Regression coverage', value: 90 },
      { name: 'Accessibility testing', value: 88 },
    ],
  },
  'AI Integration': {
    description: 'Blending automation and human oversight into workflows that surface decisions and reduce repetitive operational work.',
    skills: [
      { name: 'AI product integration', value: 88 },
      { name: 'Prompt design', value: 85 },
      { name: 'Copilots & workflow UX', value: 87 },
      { name: 'Trust layering', value: 86 },
    ],
  },
};

const SkillsMatrix = () => {
  const [activeTab, setActiveTab] = useState<SkillTab>('Frontend');
  const current = skillMap[activeTab];

  return (
    <Box component="section" id="skills" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
        <Stack spacing={3.5}>
          <Box>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 2.2 }}>
              TECH STACK
            </Typography>
            <Typography variant="h3" sx={{ mt: 1.2, fontWeight: 800, letterSpacing: '-0.05em' }}>
              Skills matrix
            </Typography>
            <Typography variant="body1" sx={{ mt: 1, color: 'text.secondary' }}>
              Depth over logo soup — grouped by the four areas I'm hired for.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            {tabs.map((tab) => (
              <Button
                key={tab}
                onClick={() => setActiveTab(tab)}
                variant={activeTab === tab ? 'contained' : 'outlined'}
                sx={{
                  px: 2.2,
                  py: 1,
                  minHeight: 42,
                  borderRadius:6,
                  background: activeTab === tab ? 'linear-gradient(135deg, #00A896 0%, #00B4D8 100%)' : 'transparent',
                  borderColor: activeTab === tab ? 'transparent' : (theme) => alpha(theme.palette.primary.main, 0.45),
                  color: activeTab === tab ? '#fff' : 'text.primary',
                  boxShadow: activeTab === tab ? '0 12px 24px rgba(0, 168, 150, 0.18)' : 'none',
                  '&:hover': {
                    borderColor: 'primary.main',
                  },
                }}
              >
                {tab}
              </Button>
            ))}
          </Box>

          <Box
            sx={{
              p: { xs: 3, md: 6 },
              borderRadius: 2,
              border: '1px solid',
              borderColor: (theme) => alpha(theme.palette.primary.main, 0.42),
              background: (theme) =>
                theme.palette.mode === 'dark'
                  ? 'rgba(17, 28, 48, 0.88)'
                  : 'rgba(255, 255, 255, 0.9)',
              boxShadow: (theme) => `0 22px 50px ${theme.palette.mode === 'dark' ? 'rgba(15,23,42,0.22)' : 'rgba(15,23,42,0.08)'}, 0 0 28px ${alpha(theme.palette.primary.main, 0.12)}`,
            }}
          >
            <Stack spacing={3}>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                {current.description}
              </Typography>

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                  gap: 3,
                }}
              >
                {current.skills.map((skill) => (
                  <Box key={skill.name}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {skill.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 800 }}>
                        {skill.value}%
                      </Typography>
                    </Box>
                    <Box sx={{ position: 'relative', height: 8, borderRadius: 999, background: 'rgba(148, 163, 184, 0.18)' }}>
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          bottom: 0,
                          width: `${skill.value}%`,
                          borderRadius: 999,
                          background: 'linear-gradient(90deg, #00A896 0%, #00B4D8 100%)',
                          transition: 'width 0.4s ease',
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default SkillsMatrix;
