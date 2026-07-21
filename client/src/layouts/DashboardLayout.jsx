import React from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, AppBar, Typography, IconButton } from '@mui/material';
import { Dashboard as DashIcon, Book as BookIcon, Leaderboard as ProgressIcon, CardMembership as CertIcon, Settings as SettingsIcon, ExitToApp as LogoutIcon } from '@mui/icons-material';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import Logo from '../components/Loader/Logo.jsx';

const drawerWidth = 240;

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const menuItems = [
    { text: 'Overview', icon: <DashIcon />, path: '/dashboard' },
    { text: 'Courses', icon: <BookIcon />, path: '/dashboard/courses' },
    { text: 'Certificates', icon: <CertIcon />, path: '/dashboard/certificates' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/dashboard/settings' },
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#09090b' }}>
      <AppBar position="fixed" sx={{ width: { sm: `calc(100% - ${drawerWidth}px)` }, ml: { sm: `${drawerWidth}px` }, background: 'rgba(9, 9, 11, 0.7)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', boxShadow: 'none' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" noWrap component="div" sx={{ fontFamily: 'Outfit', fontWeight: 700 }}>
            Student Workspace
          </Typography>
          <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 600 }}>
            {user?.name}
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, background: '#0c0c0e', borderRight: '1px solid rgba(255,255,255,0.05)' } }} open>
        <Toolbar sx={{ gap: 1, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <Logo size={24} />
          <Typography variant="subtitle1" sx={{ fontWeight: 800, fontFamily: 'Outfit', color: '#fff', letterSpacing: '0.05em' }}>EDGE³</Typography>
        </Toolbar>
        <Box sx={{ overflow: 'auto', mt: 2 }}>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton component={Link} to={item.path} selected={location.pathname === item.path} sx={{ mx: 1, borderRadius: '6px', mb: 0.5, '&.Mui-selected': { bgcolor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', '& .MuiListItemIcon-root': { color: '#10b981' } } }}>
                  <ListItemIcon sx={{ color: '#a1a1aa', minWidth: 40 }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Box sx={{ position: 'absolute', bottom: 16, left: 0, right: 0, px: 2 }}>
            <ListItemButton onClick={handleLogout} sx={{ borderRadius: '6px', color: '#ef4444', '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.08)' } }}>
              <ListItemIcon sx={{ color: '#ef4444', minWidth: 40 }}><LogoutIcon /></ListItemIcon>
              <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }} />
            </ListItemButton>
          </Box>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` }, mt: 8 }}>
        <Outlet />
      </Box>
    </Box>
  );
};
export default DashboardLayout;
