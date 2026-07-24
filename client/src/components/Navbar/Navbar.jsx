import React, { useState } from 'react';
import { AppBar, Toolbar, Button, Box, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import Logo from '../Loader/Logo.jsx';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '/courses' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <AppBar position="sticky" sx={{ background: 'rgba(9, 9, 11, 0.7)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', boxShadow: 'none' }}>
      <Toolbar sx={{ justifyContent: 'space-between', maxWidth: '1200px', width: '100%', margin: '0 auto', px: 2 }}>
        <Box display="flex" alignItems="center" component={Link} to="/" sx={{ textDecoration: 'none', gap: 1 }}>
          <Logo size={32} />
          <Box sx={{ color: '#f4f4f5', fontWeight: 800, fontSize: '1.2rem', fontFamily: 'Outfit', letterSpacing: '0.05em' }}>EDGE³</Box>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
          {navItems.map((item) => (
            <Button 
              key={item.label} 
              component={Link} 
              to={item.path} 
              sx={{ 
                color: location.pathname === item.path ? '#10b981' : '#a1a1aa', 
                fontWeight: location.pathname === item.path ? 700 : 500,
                '&:hover': { color: '#10b981' } 
              }}
            >
              {item.label}
            </Button>
          ))}
          {user ? (
            <>
              <Button component={Link} to={user.role === 'admin' ? '/admin' : '/dashboard'} variant="outlined" color="primary">
                Dashboard
              </Button>
              <Button onClick={handleLogout} variant="contained" color="secondary" sx={{ border: '1px solid rgba(16, 185, 129, 0.2)', '&:hover': { background: '#047857' } }}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button component={Link} to="/login" sx={{ color: '#f4f4f5' }}>Login</Button>
              <Button component={Link} to="/register" variant="contained" color="primary">Register</Button>
            </>
          )}
        </Box>

        <IconButton color="inherit" aria-label="open drawer" edge="start" onClick={() => setMobileOpen(true)} sx={{ display: { md: 'none' } }}>
          <MenuIcon />
        </IconButton>
      </Toolbar>

      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Box sx={{ width: 250, height: '100%', background: '#09090b', p: 3, borderLeft: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <Box display="flex" justifyContent="flex-end" mb={3}>
            <IconButton onClick={() => setMobileOpen(false)} sx={{ color: '#f4f4f5' }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton 
                  component={Link} 
                  to={item.path} 
                  selected={location.pathname === item.path}
                  onClick={() => setMobileOpen(false)}
                  sx={{ '&.Mui-selected': { color: '#10b981', bgcolor: 'rgba(16, 185, 129, 0.08)' } }}
                >
                  <ListItemText primary={item.label} sx={{ color: '#f4f4f5' }} />
                </ListItemButton>
              </ListItem>
            ))}
            {user ? (
              <>
                <ListItem disablePadding sx={{ mt: 2 }}>
                  <Button component={Link} to={user.role === 'admin' ? '/admin' : '/dashboard'} fullWidth variant="outlined" onClick={() => setMobileOpen(false)}>Dashboard</Button>
                </ListItem>
                <ListItem disablePadding sx={{ mt: 1 }}>
                  <Button onClick={() => { handleLogout(); setMobileOpen(false); }} fullWidth variant="contained">Logout</Button>
                </ListItem>
              </>
            ) : (
              <>
                <ListItem disablePadding sx={{ mt: 2 }}>
                  <Button component={Link} to="/login" fullWidth variant="outlined" onClick={() => setMobileOpen(false)}>Login</Button>
                </ListItem>
                <ListItem disablePadding sx={{ mt: 1 }}>
                  <Button component={Link} to="/register" fullWidth variant="contained" onClick={() => setMobileOpen(false)}>Register</Button>
                </ListItem>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
};
export default Navbar;
