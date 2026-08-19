import { alpha, createTheme } from '@mui/material/styles';

export type PortfolioMode = 'light' | 'dark';

const palette = {
  dark: { background: '#1d242f', paper: 'rgba(37, 47, 61, 0.72)', text: '#f3f6fa', muted: '#b9c3d1', primary: '#72d9d3', border: 'rgba(255, 255, 255, 0.12)', glowOne: 'rgba(67, 196, 191, 0.24)', glowTwo: 'rgba(232, 193, 110, 0.16)' },
  light: { background: '#f8fafb', paper: 'rgba(255, 255, 255, 0.72)', text: '#202b3b', muted: '#485a70', primary: '#249f9c', border: 'rgba(88, 106, 130, 0.16)', glowOne: 'rgba(83, 201, 194, 0.26)', glowTwo: 'rgba(237, 200, 113, 0.22)' },
};

export const createPortfolioTheme = (mode: PortfolioMode) => {
  const color = palette[mode];
  return createTheme({
    palette: { mode, primary: { main: color.primary, contrastText: mode === 'dark' ? '#17242e' : '#fff' }, secondary: { main: '#d5a54d', contrastText: '#202b3b' }, background: { default: color.background, paper: color.paper }, text: { primary: color.text, secondary: color.muted }, divider: color.border },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"DM Sans", "Segoe UI", sans-serif',
      h1: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.05 },
      h2: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.12 },
      h3: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.16 },
      h4: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 }, h5: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 }, h6: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
      button: { fontWeight: 600, textTransform: 'none' }, body1: { lineHeight: 1.65 }, body2: { lineHeight: 1.6 },
    },
    components: {
      MuiCssBaseline: { styleOverrides: {
        html: { scrollBehavior: 'smooth', scrollPaddingTop: '6rem' },
        body: { backgroundColor: color.background, color: color.text, backgroundImage: `radial-gradient(45% 60% at 20% 7%, ${color.glowOne}, transparent 70%), radial-gradient(40% 55% at 80% 2%, ${color.glowTwo}, transparent 70%)`, backgroundAttachment: 'fixed' },
        '*': { boxSizing: 'border-box' }, '::selection': { background: alpha(color.primary, 0.3) }, '::-webkit-scrollbar': { width: 10 }, '::-webkit-scrollbar-thumb': { background: color.primary, borderRadius: 99 },
      } },
      MuiContainer: { styleOverrides: { maxWidthXl: { maxWidth: '1200px !important' } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiButton: { styleOverrides: {
        root: { borderRadius: 999, minHeight: 44, fontWeight: 600, transition: 'transform .24s cubic-bezier(.22,1,.36,1), box-shadow .24s ease', '&:hover': { transform: 'translateY(-2px)' } },
        contained: { boxShadow: `0 12px 28px ${alpha(color.primary, 0.18)}` }, outlined: { borderColor: color.border, color: color.text, backgroundColor: color.paper },
      } },
      MuiCard: { styleOverrides: { root: { borderRadius: 24, backgroundImage: 'none', border: `1px solid ${alpha(color.primary, 0.28)}`, boxShadow: `0 18px 42px ${alpha(color.primary, 0.08)}` } } },
      MuiChip: { styleOverrides: { root: { borderRadius: 999, fontWeight: 600, border: `1px solid ${alpha(color.primary, 0.28)}`, background: `linear-gradient(135deg, ${alpha(color.primary, 0.1)}, ${alpha('#d5a54d', 0.06)})`, transition: 'transform .2s ease, border-color .2s ease, box-shadow .2s ease', '&:hover': { transform: 'translateY(-2px)', borderColor: color.primary, boxShadow: `0 6px 16px ${alpha(color.primary, 0.16)}` } } } },
    },
  });
};
