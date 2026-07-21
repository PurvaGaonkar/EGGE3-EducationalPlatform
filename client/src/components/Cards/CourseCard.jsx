import React from 'react';
import { Card, CardContent, CardMedia, Typography, Box, Chip, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaRegClock } from 'react-icons/fa';

export const CourseCard = ({ course }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      style={{ height: '100%' }}
    >
      <Card sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        background: 'rgba(15, 23, 42, 0.45)', 
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}>
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="180"
            image={course.thumbnail || 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=600'}
            alt={course.title}
          />
          <Chip
            label={course.category}
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              bgcolor: 'rgba(6, 78, 59, 0.85)',
              color: '#34d399',
              fontWeight: 600,
              backdropFilter: 'blur(4px)',
            }}
          />
        </Box>
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
            <Box display="flex" alignItems="center" gap={0.5}>
              <FaStar color="#10b981" />
              <Typography variant="body2" color="text.primary" sx={{ fontWeight: 600 }}>{course.rating}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={0.5} sx={{ color: '#a1a1aa' }}>
              <FaRegClock />
              <Typography variant="caption">{course.duration}</Typography>
            </Box>
          </Box>

          <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1, fontSize: '1.15rem', color: '#fff', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '2.8rem' }}>
            {course.title}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {course.description}
          </Typography>

          <Box display="flex" justifyContent="space-between" alignItems="center" mt="auto">
            <Typography variant="h6" sx={{ color: '#10b981', fontWeight: 800 }}>
              ${course.price}
            </Typography>
            <Button component={Link} to={`/courses/${course._id}`} size="small" variant="contained" color="primary">
              Learn More
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};
export default CourseCard;
