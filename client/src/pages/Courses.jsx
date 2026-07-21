import React, { useState, useEffect } from 'react';
import { Box, Container, Grid, TextField, Tabs, Tab, MenuItem, Select, FormControl, InputLabel, Pagination, Skeleton } from '@mui/material';
import CourseCard from '../components/Cards/CourseCard.jsx';
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx';
import api from '../services/api.js';

export const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const res = await api.get('/courses', {
          params: { search, category, difficulty, sort, page, limit: 6 }
        });
        if (res.data.success) {
          setCourses(res.data.courses);
          setTotalPages(res.data.pages);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [search, category, difficulty, sort, page]);

  return (
    <Container maxWidth="lg" sx={{ py: 10 }}>
      <SectionTitle title="Accelerated Learning Tracks" subtitle="Catalog" />
      <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={2} mb={4} alignItems="center">
        <TextField fullWidth size="small" placeholder="Search course title..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Difficulty</InputLabel>
          <Select value={difficulty} label="Difficulty" onChange={(e) => { setDifficulty(e.target.value); setPage(1); }}>
            <MenuItem value="All">All Levels</MenuItem>
            <MenuItem value="Beginner">Beginner</MenuItem>
            <MenuItem value="Intermediate">Intermediate</MenuItem>
            <MenuItem value="Advanced">Advanced</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Sort By</InputLabel>
          <Select value={sort} label="Sort By" onChange={(e) => setSort(e.target.value)}>
            <MenuItem value="default">Newest</MenuItem>
            <MenuItem value="price_asc">Price: Low to High</MenuItem>
            <MenuItem value="price_desc">Price: High to Low</MenuItem>
            <MenuItem value="rating">Top Rated</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Tabs value={category} onChange={(e, val) => { setCategory(val); setPage(1); }} sx={{ mb: 4 }} textColor="primary" indicatorColor="primary">
        {['All', 'Development', 'Design', 'Data Science'].map(c => <Tab key={c} label={c} value={c} />)}
      </Tabs>
      <Grid container spacing={4}>
        {loading
          ? Array(6).fill(0).map((_, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Skeleton variant="rectangular" height={180} sx={{ borderRadius: '8px', bgcolor: 'rgba(255,255,255,0.05)' }} />
                <Skeleton variant="text" sx={{ mt: 2, bgcolor: 'rgba(255,255,255,0.05)' }} />
                <Skeleton variant="text" width="60%" sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
              </Grid>
            ))
          : courses.map(course => (
              <Grid item xs={12} sm={6} md={4} key={course._id}>
                <CourseCard course={course} />
              </Grid>
            ))}
      </Grid>
      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={6}>
          <Pagination count={totalPages} page={page} onChange={(e, val) => setPage(val)} color="primary" />
        </Box>
      )}
    </Container>
  );
};
export default Courses;
