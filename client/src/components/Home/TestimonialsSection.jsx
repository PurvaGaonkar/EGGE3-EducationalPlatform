import React from 'react';
import { Box, Container, Grid } from '@mui/material';
import TestimonialCard from '../Cards/TestimonialCard.jsx';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

const testimonials = [
  {
    quote: "The modular structure of the EDGE3 courses helped me understand Express and mongoose relationships better than any video course.",
    name: "Clara Reynolds",
    role: "Fullstack Developer",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150"
  },
  {
    quote: "MUI customizations combined with Framer Motion transitions are extremely clean. The Apple-level aesthetic matches their description.",
    name: "Brandon Scott",
    role: "Senior Frontend Designer",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150"
  },
  {
    quote: "Having separate controllers, services and routes keeps files clean. Under 150 lines rule is a game changer for maintainability.",
    name: "Emily Watson",
    role: "Backend Team Lead",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150"
  }
];

export const TestimonialsSection = () => {
  return (
    <Box sx={{ py: 10, position: 'relative' }}>
      <Container maxWidth="lg">
        <SectionTitle title="What Our Students Say" subtitle="Testimonials" />
        <Grid container spacing={4}>
          {testimonials.map((t, idx) => (
            <Grid item xs={12} md={4} key={idx}>
              <TestimonialCard {...t} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
export default TestimonialsSection;
