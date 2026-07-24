import React, { useState } from 'react';
import { Box, Container, Card, CardContent, Typography, TextField, Button, Alert, Link as MuiLink } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import Logo from '../components/Loader/Logo.jsx';

const schema = yup.object().shape({
  email: yup.string().required('Email is required').email('Must be a valid email'),
});

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [success, setSuccess] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      setError('');
      setSuccess('');
      const res = await api.post('/auth/forgot-password', data);
      if (res.data.success) {
        setSuccess('Reset link generated (simulation)!');
        setResetToken(res.data.token);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to request reset link');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ py: 12, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Logo size={40} />
        <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'Outfit', color: '#fff' }}>EDGE³</Typography>
      </Box>
      <Card sx={{ width: '100%', background: 'rgba(15, 23, 42, 0.45)', border: '1px solid rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(8px)' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" align="center" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 2, color: '#fff' }}>Forgot Password</Typography>
          <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 3 }}>
            Enter your email and we'll send a simulation link to reset your credentials.
          </Typography>

          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          {resetToken ? (
            <Box display="flex" flexDirection="column" gap={2} sx={{ mt: 2 }}>
              <Alert severity="info" sx={{ wordBreak: 'break-all' }}>
                <strong>Local Reset Token:</strong><br /> {resetToken}
              </Alert>
              <Button 
                variant="contained" 
                color="primary" 
                onClick={() => navigate(`/reset-password?token=${resetToken}`)}
              >
                Proceed to Reset Password
              </Button>
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmit(onSubmit)} display="flex" flexDirection="column" gap={2.5}>
              <TextField {...register('email')} error={!!errors.email} helperText={errors.email?.message} label="Email Address" fullWidth variant="outlined" />
              <Button type="submit" variant="contained" color="primary" disabled={isSubmitting} size="large" fullWidth>
                {isSubmitting ? 'Sending Request...' : 'Send Reset Link'}
              </Button>
            </Box>
          )}

          <Box mt={3} textAlign="center">
            <MuiLink component={Link} to="/login" color="primary" sx={{ fontWeight: 600, textDecoration: 'none' }}>
              Back to Login
            </MuiLink>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default ForgotPassword;
