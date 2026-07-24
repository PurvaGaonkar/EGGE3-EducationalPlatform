import React, { useState, useEffect } from 'react';
import { Box, Container, Card, CardContent, Typography, TextField, Button, Alert } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api.js';
import Logo from '../components/Loader/Logo.jsx';

const schema = yup.object().shape({
  password: yup.string().required('New password is required').min(6, 'Password must be at least 6 characters'),
  confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match').required('Confirm password is required'),
});

export const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const t = searchParams.get('token');
    if (t) {
      setToken(t);
    } else {
      setError('Invalid reset link: missing token parameter');
    }
  }, [searchParams]);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    if (!token) return setError('Missing reset token');
    try {
      setError('');
      const res = await api.post('/auth/reset-password', {
        token,
        password: data.password,
      });
      if (res.data.success) {
        setSuccess('Password updated successfully! Redirecting to login...');
        setTimeout(() => navigate('/login'), 2500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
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
          <Typography variant="h5" align="center" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 2, color: '#fff' }}>Reset Password</Typography>

          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} display="flex" flexDirection="column" gap={2.5}>
            <TextField {...register('password')} error={!!errors.password} helperText={errors.password?.message} type="password" label="New Password" fullWidth variant="outlined" />
            <TextField {...register('confirmPassword')} error={!!errors.confirmPassword} helperText={errors.confirmPassword?.message} type="password" label="Confirm Password" fullWidth variant="outlined" />
            <Button type="submit" variant="contained" color="primary" disabled={isSubmitting || !token} size="large" fullWidth>
              {isSubmitting ? 'Updating...' : 'Update Password'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default ResetPassword;
