import React, { useState } from 'react';
import { Box, Container, Typography, TextField, Button, Alert, Card, CardContent } from '@mui/material';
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
      <Container maxWidth="sm">
        <SectionTitle title="Get in Touch" subtitle="Contact Support" />
        <Card sx={{ background: 'rgba(15, 23, 42, 0.45)', border: '1px solid rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(8px)', p: 2 }}>
          <CardContent>
            <Typography variant="h5" align="center" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>Submit a Message</Typography>
            {success && <Alert severity="success" sx={{ mb: 3 }}>Message submitted successfully! We'll reply within 24 hours.</Alert>}
            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
            <Box component="form" onSubmit={handleSubmit(onSubmit)} display="flex" flexDirection="column" gap={2.5}>
              <TextField {...register('name')} error={!!errors.name} helperText={errors.name?.message} label="Full Name" fullWidth variant="outlined" />
              <TextField {...register('email')} error={!!errors.email} helperText={errors.email?.message} label="Email Address" fullWidth variant="outlined" />
              <TextField {...register('subject')} error={!!errors.subject} helperText={errors.subject?.message} label="Subject" fullWidth variant="outlined" />
              <TextField {...register('message')} error={!!errors.message} helperText={errors.message?.message} label="Message" multiline rows={4} fullWidth variant="outlined" />
              <Button type="submit" variant="contained" color="primary" disabled={isSubmitting} size="large" fullWidth>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};
export default Contact;
