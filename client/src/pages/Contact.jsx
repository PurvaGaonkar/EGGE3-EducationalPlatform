import React, { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, Button, Alert, Card, CardContent } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import api from '../services/api.js';
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx';

const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().required('Email is required').email('Must be a valid email'),
  subject: yup.string().required('Subject is required').min(3, 'Subject must be at least 3 characters'),
  message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters'),
});

export const Contact = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      setError('');
      const res = await api.post('/contact', data);
      if (res.data.success) {
        setSuccess(true);
        reset();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit form');
    }
  };

  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <SectionTitle title="Get in Touch" subtitle="Contact Support" />
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 2, color: '#fff' }}>Submit a Message</Typography>
            {success && <Alert severity="success" sx={{ mb: 3 }}>Message submitted successfully! We'll reply within 24 hours.</Alert>}
            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
            <Box component="form" onSubmit={handleSubmit(onSubmit)} display="flex" flexDirection="column" gap={2.5}>
              <TextField {...register('name')} error={!!errors.name} helperText={errors.name?.message} label="Full Name" fullWidth variant="outlined" />
              <TextField {...register('email')} error={!!errors.email} helperText={errors.email?.message} label="Email Address" fullWidth variant="outlined" />
              <TextField {...register('subject')} error={!!errors.subject} helperText={errors.subject?.message} label="Subject" fullWidth variant="outlined" />
              <TextField {...register('message')} error={!!errors.message} helperText={errors.message?.message} label="Message" multiline rows={4} fullWidth variant="outlined" />
              <Button type="submit" variant="contained" color="primary" disabled={isSubmitting} size="large">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 2, color: '#fff' }}>Office Location</Typography>
            <Card sx={{ background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)', height: '360px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)' }} />
              <CardContent sx={{ zIndex: 1, textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#10b981' }}>San Francisco, CA</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>100 Pine Street, Suite 1200</Typography>
                <Typography variant="body2" color="text.secondary">San Francisco, CA 94111</Typography>
                <Box mt={4} sx={{ width: '200px', height: '100px', border: '1px dashed rgba(16,185,129,0.3)', borderRadius: '8px', mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Typography variant="caption" color="text.secondary">[ Interactive Map Placeholder ]</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
export default Contact;
