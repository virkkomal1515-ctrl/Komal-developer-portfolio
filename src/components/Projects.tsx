import { alpha, Box, Button, Card, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import CodeIcon from '@mui/icons-material/Code';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import BuildIcon from '@mui/icons-material/Build';
import { PROJECTS } from '../data/portfolioData';

const Projects = () => {
  return (
    <Box component="section" id="projects" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
        <Stack spacing={3.5}>
          <Box>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 2.2 }}>
              PROJECTS
            </Typography>
            <Typography variant="h3" sx={{ mt: 1.5, fontWeight: 800, letterSpacing: '-0.05em' }}>
              Problems solved, measured in numbers.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {PROJECTS.map((project) => (
              <Grid key={project.id} size={{ xs: 12, md: 6 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    background: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(17, 28, 48, 0.88)' : 'rgba(255, 255, 255, 0.94)',
                    p: { xs: 2.5, md: 3 },
                    boxShadow: '0 20px 40px rgba(15, 23, 42, 0.06)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 24px 50px rgba(15, 23, 42, 0.1)',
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

                    <Box sx={{ display: 'grid', gap: 0.9 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <FlagOutlinedIcon fontSize="small" sx={{ color: 'primary.main' }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Problem</Typography>
                      </Box>
                      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        {project.problem}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'grid', gap: 0.9 }}>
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
                              background: (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.1 : 0.06),
                              border: '1px solid',
                              borderColor: 'divider',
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

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {project.techStack.map((tech) => (
                        <Chip
                          key={`${project.id}-${tech}`}
                          label={tech}
                          size="small"
                          sx={{
                            fontFamily: '"JetBrains Mono", monospace',
                            fontWeight: 700,
                            background: (theme) => (theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.03)'),
                            border: '1px solid',
                            borderColor: 'divider',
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
