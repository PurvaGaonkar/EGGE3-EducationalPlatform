import React, { useState } from 'react';
import { Typography, Box, Card, CardContent, TextField, Button, Alert } from '@mui/material';
import { useAuth } from '../../hooks/useAuth.js';

export const Settings = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [success, setSuccess] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSuccess('Settings updated successfully (Simulation)!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>Profile Settings</Typography>
      <Card sx={{ maxWidth: 500, background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <CardContent sx={{ p: 4 }}>
          {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}
          <Box component="form" onSubmit={handleSave} display="flex" flexDirection="column" gap={3}>
            <TextField label="Full Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
            <TextField label="Email Address" value={email} disabled fullWidth helperText="Email address modification is locked." />
            <TextField label="User Role" value={user?.role?.toUpperCase()} disabled fullWidth />
            <Button type="submit" variant="contained" color="primary" size="large">
              Save Changes
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
export default Settings;
