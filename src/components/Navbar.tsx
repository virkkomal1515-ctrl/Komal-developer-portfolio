import { useEffect, useState } from 'react';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import { AppBar, Avatar, Box, Button, Container, Drawer, IconButton, List, ListItem, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material';

export interface NavItem { label: string; href: string; }
export interface NavbarProps {
  brandName?: string;
  navItems?: NavItem[];
  initialMode?: 'light' | 'dark';
  onModeChange?: (mode: 'light' | 'dark') => void;
}

const defaultNavItems: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({ brandName = 'Komal', navItems = defaultNavItems, initialMode = 'dark', onModeChange }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mode, setMode] = useState(initialMode);
  const [activeHref, setActiveHref] = useState('#work');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    const updateActiveItem = () => {
      const offset = window.scrollY + 128;
      const active = navItems.findLast((item) => {
        const section = document.querySelector(item.href);
        return section ? section.getBoundingClientRect().top + window.scrollY <= offset : false;
      });
      if (active) setActiveHref(active.href);
    };
    updateActiveItem();
    window.addEventListener('scroll', updateActiveItem, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveItem);
  }, [navItems]);

  const handleModeToggle = () => {
    const nextMode = mode === 'light' ? 'dark' : 'light';
    setMode(nextMode);
    onModeChange?.(nextMode);
  };

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <>
      <AppBar position="fixed" color="transparent" elevation={0} sx={{ zIndex: 1200, background: mode === 'dark' ? 'rgba(6, 13, 22, 0.62)' : 'rgba(248, 250, 251, 0.70)', backdropFilter: 'blur(14px)', borderBottom: '1px solid', borderColor: 'rgba(255,255,255,0.045)' }}>
        <Container maxWidth="xl" sx={{ px: { xs: 2.5, md: 2.5 } }}>
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 64 }, display: 'flex', gap: { xs: 1, md: 2 } }}>
            <Box component="a" href="#top" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary', whiteSpace: 'nowrap' }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', color: 'primary.contrastText', fontWeight: 700, fontSize: '0.84rem' }}>K</Avatar>
              <Typography component="span" sx={{ fontSize: '0.86rem', fontWeight: 700, letterSpacing: '-0.025em' }}>{brandName}</Typography>
              <Typography component="span" sx={{ display: { xs: 'none', sm: 'inline' }, fontSize: '0.86rem', color: 'text.secondary', fontWeight: 600 }}>/ UI Architect</Typography>
            </Box>

            <Box component="nav" aria-label="Primary navigation" sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5, ml: 'auto' }}>
              {navItems.map((item) => {
                const active = activeHref === item.href;
                return (
                  <Button key={item.href} component="a" href={item.href} onClick={() => setActiveHref(item.href)} size="small" aria-current={active ? 'page' : undefined} sx={{ position: 'relative', minHeight: 44, minWidth: 0, px: 1.75, color: active ? 'text.primary' : 'text.secondary', fontWeight: active ? 700 : 500, borderRadius: 999, '&::after': { content: '""', position: 'absolute', left: 14, right: 14, bottom: 2, height: 2, borderRadius: 9, backgroundColor: 'primary.main', transform: active ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform .22s ease' }, '&:hover': { backgroundColor: 'transparent', color: 'text.primary' } }}>{item.label}</Button>
                );
              })}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: { xs: 'auto', md: 0 } }}>
              <IconButton aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} onClick={handleModeToggle} sx={iconButtonSx}>{mode === 'light' ? <Brightness4Icon sx={{ fontSize: 19 }} /> : <Brightness7Icon sx={{ fontSize: 19 }} />}</IconButton>
              <Button component="a" href="#contact" variant="contained" sx={{ display: { xs: 'none', sm: 'inline-flex' }, minHeight: 44, px: 2.5, bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main' } }}>Hire me</Button>
              <IconButton aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)} sx={{ ...iconButtonSx, display: { xs: 'inline-flex', md: 'none' } }}>{mobileOpen ? <CloseIcon /> : <MenuIcon />}</IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={mobileOpen} onClose={closeMobileMenu} slotProps={{ backdrop: { sx: { backgroundColor: 'rgba(3, 10, 18, 0.58)', backdropFilter: 'blur(4px)' } }, paper: { sx: { width: 288, p: 2, backgroundColor: 'background.default' } } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}><Typography variant="h6">Menu</Typography><IconButton aria-label="Close navigation menu" onClick={closeMobileMenu}><CloseIcon /></IconButton></Box>
        <List component="nav" aria-label="Mobile navigation">
          {navItems.map((item) => <ListItem key={item.href} disablePadding><ListItemButton component="a" href={item.href} onClick={closeMobileMenu} selected={activeHref === item.href} sx={{ borderRadius: 2 }}><ListItemText primary={item.label} /></ListItemButton></ListItem>)}
        </List>
        <Button component="a" href="#contact" variant="contained" onClick={closeMobileMenu} fullWidth sx={{ mt: 2, bgcolor: 'primary.main', color: 'primary.contrastText' }}>Hire me</Button>
      </Drawer>
    </>
  );
};

const iconButtonSx = { width: 44, height: 44, border: '1px solid', borderColor: 'divider', backgroundColor: 'background.paper', color: 'text.primary', '&:hover': { backgroundColor: 'background.paper', borderColor: 'primary.main' } };

export default Navbar;
