import React, { useState } from 'react';
import { Box, Container, Card, CardContent, Typography, TextField, Button, Alert, Link as MuiLink } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import Logo from '../components/Loader/Logo.jsx';

const schema = yup.object().shape({
  email: yup.string().required('Email is required').email('Must be a valid email'),
  password: yup.string().required('Password is required'),
});

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      setError('');
      const res = await login(data.email, data.password);
      if (res.success) {
        navigate(res.user.role === 'admin' ? '/admin' : '/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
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
          <Typography variant="h5" align="center" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>Welcome Back</Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box component="form" onSubmit={handleSubmit(onSubmit)} display="flex" flexDirection="column" gap={2.5}>
            <TextField {...register('email')} error={!!errors.email} helperText={errors.email?.message} label="Email Address" fullWidth variant="outlined" />
            <TextField {...register('password')} error={!!errors.password} helperText={errors.password?.message} type="password" label="Password" fullWidth variant="outlined" />
            <Box display="flex" justifyContent="flex-end" sx={{ mt: -1, mb: 0.5 }}>
              <MuiLink component={Link} to="/forgot-password" variant="body2" color="primary" sx={{ textDecoration: 'none' }}>
                Forgot Password?
              </MuiLink>
            </Box>
            <Button type="submit" variant="contained" color="primary" disabled={isSubmitting} size="large" fullWidth>
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </Button>
          </Box>
          <Box mt={3} textAlign="center">
            <Typography variant="body2" color="text.secondary">
              Don't have an account?{' '}
              <MuiLink component={Link} to="/register" color="primary" sx={{ fontWeight: 600 }}>Create Account</MuiLink>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};
export default Login;
