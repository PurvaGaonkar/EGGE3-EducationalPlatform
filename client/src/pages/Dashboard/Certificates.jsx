import React, { useState, useEffect } from 'react';
import { Typography, Box, Card, CardContent, Button, Divider, Alert } from '@mui/material';
import { FaAward } from 'react-icons/fa';
import api from '../../services/api.js';

export const Certificates = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const res = await api.get('/courses/enrollments/me');
        if (res.data.success) {
          // Filter only completed courses
          setEnrollments(res.data.enrollments.filter(e => e.isCompleted));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCertificates();
  }, []);

  if (loading) return <Typography>Loading certificates...</Typography>;

  return (
    <Box>
      <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>My Credentials</Typography>
      {enrollments.length === 0 ? (
        <Alert severity="info" sx={{ background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)', color: '#a1a1aa' }}>
          No certificates unlocked yet. Hit 100% progress on any track to unlock your official developer credentials.
        </Alert>
      ) : (
        <Box display="flex" flexDirection="column" gap={2}>
          {enrollments.map((enroll) => (
            <Card key={enroll._id} sx={{ background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                <Box display="flex" alignItems="center" gap={3}>
                  <FaAward size={36} color="#10b981" />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#fff' }}>{enroll.course?.title} - Developer Certificate</Typography>
                    <Typography variant="caption" color="text.secondary">Issued: {new Date(enroll.updatedAt).toLocaleDateString()}</Typography>
                  </Box>
                </Box>
                <Button variant="outlined" color="primary" href={`http://localhost:5000/api/certificates/${enroll.certificateUrl}`} target="_blank">
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};
export default Certificates;
