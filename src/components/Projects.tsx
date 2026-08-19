import { useCallback, useEffect, useRef } from 'react';
import { alpha, Box, Button, Card, Chip, Container, Grid, IconButton, Stack, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CodeIcon from '@mui/icons-material/Code';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import BuildIcon from '@mui/icons-material/Build';
import { PROJECTS } from '../data/portfolioData';

const Projects = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const activeProjectRef = useRef(0);
  const goToProject = useCallback((index: number) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const nextIndex = (index + PROJECTS.length) % PROJECTS.length;
    activeProjectRef.current = nextIndex;
    carousel.scrollTo({ left: (carousel.children[nextIndex] as HTMLElement | undefined)?.offsetLeft ?? 0, behavior: 'smooth' });
  }, []);
  const scrollProjects = (direction: number) => goToProject(activeProjectRef.current + direction);

  useEffect(() => {
    const timer = window.setInterval(() => goToProject(activeProjectRef.current + 1), 8000);
    return () => window.clearInterval(timer);
  }, [goToProject]);

  return (
    <Box component="section" id="projects" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
        <Stack spacing={3.5}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2 }}>
            <Box><Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 2.2 }}>
              PROJECTS
            </Typography>
            <Typography variant="h3" sx={{ mt: 1.5, fontWeight: 800, letterSpacing: '-0.05em' }}>
              Problems solved, measured in numbers.
            </Typography></Box>
            <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <IconButton aria-label="Previous projects" onClick={() => scrollProjects(-1)} sx={carouselControlSx}><ArrowBackIcon /></IconButton>
              <IconButton aria-label="Next projects" onClick={() => scrollProjects(1)} sx={carouselControlSx}><ArrowForwardIcon /></IconButton>
            </Stack>
          </Box>

          <Grid ref={carouselRef} container spacing={0} aria-label="Projects carousel" onScroll={(event) => {
            const carousel = event.currentTarget;
            const closestIndex = Array.from(carousel.children).reduce((closest, card, index) => Math.abs((card as HTMLElement).offsetLeft - carousel.scrollLeft) < Math.abs((carousel.children[closest] as HTMLElement).offsetLeft - carousel.scrollLeft) ? index : closest, 0);
            activeProjectRef.current = closestIndex;
          }} sx={{ flexWrap: 'nowrap', overflowX: 'auto', mx: { xs: -2, md: 0 }, px: { xs: 2, md: 0 }, pb: 1.5, scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch', '&::-webkit-scrollbar': { display: 'none' } }}>
            {PROJECTS.map((project) => (
              <Grid key={project.id} size={{ xs: 12 }} sx={{ flex: '0 0 100%', maxWidth: '100%', scrollSnapAlign: 'start' }}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: (theme) => alpha(theme.palette.primary.main, 0.5),
                    background: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(17, 28, 48, 0.88)' : 'rgba(255, 255, 255, 0.94)',
                    p: { xs: 2.5, md: 3 },
                    boxShadow: '0 20px 40px rgba(15, 23, 42, 0.06), 0 0 18px rgba(114, 217, 211, 0.12)',
                    animation: 'projectCardGlow 4s ease-in-out infinite',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                    '@keyframes projectCardGlow': {
                      '0%, 100%': { boxShadow: '0 20px 40px rgba(15, 23, 42, 0.06), 0 0 18px rgba(114, 217, 211, 0.12)' },
                      '50%': { boxShadow: '0 20px 40px rgba(15, 23, 42, 0.08), 0 0 30px rgba(114, 217, 211, 0.28)' },
                    },
                    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: 'primary.main',
                      boxShadow: '0 24px 50px rgba(15, 23, 42, 0.1), 0 0 34px rgba(114, 217, 211, 0.34)',
                    },
                  }}
                >
                  <Stack spacing={2.5}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                      <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.04em' }}>
                          {project.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                          {project.highlight}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'grid', gap: 0.9, p: { xs: 1.5, md: 1.75 }, borderRadius: 2.5, background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)}, ${alpha(theme.palette.background.paper, 0.18)})`, border: '1px solid', borderColor: (theme) => alpha(theme.palette.primary.main, 0.34), boxShadow: (theme) => `inset 3px 0 0 ${alpha(theme.palette.primary.main, 0.8)}, 0 8px 20px ${alpha(theme.palette.primary.main, 0.08)}` }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <FlagOutlinedIcon fontSize="small" sx={{ color: 'primary.main' }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Problem</Typography>
                      </Box>
                      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        {project.problem}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'grid', gap: 0.9, p: { xs: 1.5, md: 1.75 }, borderRadius: 2.5, background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)}, ${alpha(theme.palette.secondary.main, 0.07)})`, border: '1px solid', borderColor: (theme) => alpha(theme.palette.primary.main, 0.34), boxShadow: (theme) => `inset 3px 0 0 ${alpha(theme.palette.secondary.main, 0.75)}, 0 8px 20px ${alpha(theme.palette.secondary.main, 0.06)}` }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <BuildIcon fontSize="small" sx={{ color: 'primary.main' }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Technical challenge</Typography>
                      </Box>
                      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        {project.challenge}
                      </Typography>
                    </Box>

                    <Grid container spacing={1.2}>
                      {project.metrics.map((metric) => (
                        <Grid key={`${project.id}-${metric}`} size={{ xs: 12, sm: 4 }}>
                          <Box
                            sx={{
                              borderRadius: 2,
                              background: (theme) => `linear-gradient(145deg, ${alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.18 : 0.1)}, ${alpha(theme.palette.background.paper, 0.4)})`,
                              border: '1px solid',
                              borderColor: (theme) => alpha(theme.palette.primary.main, 0.32),
                              p: 1.25,
                              minHeight: 70,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              textAlign: 'center',
                              fontWeight: 700,
                              color: 'text.primary',
                            }}
                          >
                            {metric}
                          </Box>
                        </Grid>
                      ))}
                    </Grid>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, p: 1.25, borderRadius: 2.5, border: '1px solid', borderColor: (theme) => alpha(theme.palette.primary.main, 0.3), background: (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.05 : 0.035), boxShadow: (theme) => `inset 0 1px 0 ${alpha(theme.palette.common.white, 0.06)}` }}>
                      {project.techStack.map((tech) => (
                        <Chip
                          key={`${project.id}-${tech}`}
                          label={tech}
                          size="small"
                          sx={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontWeight: 700,
                            background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.14 : 0.08)}, ${alpha(theme.palette.secondary.main, theme.palette.mode === 'dark' ? 0.08 : 0.05)})`,
                            border: '1px solid',
                            borderColor: (theme) => alpha(theme.palette.primary.main, 0.3),
                            color: 'text.primary',
                          }}
                        />
                      ))}
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1.5, flexWrap: 'wrap' }}>
                      <Button
                        variant="contained"
                        endIcon={<ArrowOutwardIcon />}
                        sx={{
                          background: 'linear-gradient(135deg, #00A896 0%, #00B4D8 100%)',
                          fontWeight: 800,
                          px: 2,
                        }}
                      >
                        Live demo ↗
                      </Button>
                      <Button
                        component="a"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant="outlined"
                        startIcon={<CodeIcon />}
                        sx={{
                          borderColor: 'divider',
                          color: 'text.primary',
                          fontWeight: 700,
                          px: 2,
                        }}
                      >
                        {'</> View code'}
                      </Button>
                    </Box>
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
};

export default Projects;

const carouselControlSx = {
  width: 44,
  height: 44,
  border: '1px solid',
  borderColor: 'divider',
  color: 'text.primary',
  backgroundColor: 'background.paper',
  '&:hover': { borderColor: 'primary.main', backgroundColor: 'background.paper' },
};
