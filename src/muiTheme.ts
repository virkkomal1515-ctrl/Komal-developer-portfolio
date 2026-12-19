import { createTheme } from '@mui/material/styles';
import type { ThemeMode } from './hooks/useThemeMode';

/** MUI theme mirroring the CSS tokens in index.css, used by the dashboard demos. */
export const createMuiTheme = (mode: ThemeMode) => {
  const dark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? '#f0754e' : '#c8492b', contrastText: dark ? '#1a0d07' : '#fff8f2' },
      secondary: { main: dark ? '#3aa885' : '#14906a' },
      success: { main: dark ? '#4fb878' : '#2f7d4f' },
      warning: { main: dark ? '#e0a33a' : '#a86a00' },
      error: { main: dark ? '#ef6b5b' : '#c0392b' },
      background: { default: dark ? '#12110f' : '#f3eee6', paper: dark ? '#1c1a17' : '#fbf8f3' },
      text: { primary: dark ? '#efe9df' : '#1b1916', secondary: dark ? '#a39b8e' : '#6e665b' },
      divider: dark ? 'rgba(239,233,223,0.1)' : 'rgba(27,25,22,0.12)',
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
      button: { textTransform: 'none', fontWeight: 560 },
    },
    components: {
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiTableCell: { styleOverrides: { root: { borderColor: dark ? 'rgba(239,233,223,0.08)' : 'rgba(27,25,22,0.08)' }, head: { fontWeight: 600, fontSize: 12, letterSpacing: '0.04em', textTransform: 'uppercase' } } },
      MuiChip: { styleOverrides: { root: { fontWeight: 560 } } },
      MuiToggleButton: { styleOverrides: { root: { textTransform: 'none', paddingTop: 4, paddingBottom: 4 } } },
    },
  });
};
