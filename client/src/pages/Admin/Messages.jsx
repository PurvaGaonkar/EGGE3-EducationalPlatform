import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Typography, Box } from '@mui/material';
import api from '../../services/api.js';

export const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const res = await api.get('/contact/messages');
      if (res.data.success) {
        setMessages(res.data.messages);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await api.put(`/contact/messages/${id}/read`);
      fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Typography>Loading message submissions...</Typography>;

  return (
    <Box>
      <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>Student Inquiries</Typography>
      <TableContainer component={Paper} sx={{ background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <Table>
          <TableHead>
            <TableRow><TableCell>Date</TableCell><TableCell>From</TableCell><TableCell>Subject</TableCell><TableCell>Message</TableCell><TableCell>Status</TableCell></TableRow>
          </TableHead>
          <TableBody>
            {messages.map((m) => (
              <TableRow key={m._id} sx={{ bgcolor: m.isRead ? 'transparent' : 'rgba(16, 185, 129, 0.03)' }}>
                <TableCell>{new Date(m.createdAt).toLocaleDateString()}</TableCell>
                <TableCell sx={{ color: '#fff' }}>{m.name} ({m.email})</TableCell>
                <TableCell sx={{ fontWeight: m.isRead ? 400 : 700 }}>{m.subject}</TableCell>
                <TableCell sx={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.message}</TableCell>
                <TableCell>
                  {m.isRead ? (
                    <Typography variant="caption" color="text.secondary">Read</Typography>
                  ) : (
                    <Button onClick={() => handleMarkRead(m._id)} size="small" variant="outlined" color="primary">Mark Read</Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
export default Messages;
