import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Typography, Box, TextField } from '@mui/material';
import api from '../../services/api.js';

export const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Development');
  const [price, setPrice] = useState(49.99);
  const [instructor, setInstructor] = useState('Dr. Mitchell');
  const [duration, setDuration] = useState('10 hours');
  const [description, setDescription] = useState('Modular course curriculum.');

  const fetchCourses = async () => {
    try {
      const res = await api.get('/courses?limit=10');
      if (res.data.success) setCourses(res.data.courses);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post('/courses', { title, category, price, instructor, duration, description });
      setTitle('');
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/courses/${id}`);
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Typography>Loading tracks...</Typography>;

  return (
    <Box>
      <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>Catalog Management</Typography>
      <Box component="form" onSubmit={handleAdd} display="flex" gap={2} mb={4} flexWrap="wrap">
        <TextField size="small" placeholder="Course Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <TextField size="small" placeholder="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <Button type="submit" variant="contained" color="primary">Quick Add Course</Button>
      </Box>
      <TableContainer component={Paper} sx={{ background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <Table>
          <TableHead>
            <TableRow><TableCell>Title</TableCell><TableCell>Category</TableCell><TableCell>Price</TableCell><TableCell>Actions</TableCell></TableRow>
          </TableHead>
          <TableBody>
            {courses.map((c) => (
              <TableRow key={c._id}>
                <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{c.title}</TableCell>
                <TableCell>{c.category}</TableCell>
                <TableCell>${c.price}</TableCell>
                <TableCell><Button onClick={() => handleDelete(c._id)} size="small" color="error">Delete</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
export default Courses;
