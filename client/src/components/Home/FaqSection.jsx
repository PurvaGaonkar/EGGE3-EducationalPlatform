import React, { useState } from 'react';
import { Box, Container, Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

const faqs = [
  { q: "Is EDGE³ suitable for first-year students?", a: "Yes. The platform adapts to your academic year and experience level, building foundational skills first." },
  { q: "Will I receive placement assistance?", a: "Yes. We provide internship opportunities, resume reviews, mock interviews, and direct placement partner matching." },
  { q: "Are the projects industry-level?", a: "Yes. Students build real-world micro-services and UI dashboards inspired by startups and top-tier tech companies." },
  { q: "Will I receive certificates?", a: "Yes. Every completed program track includes cryptographically verified completion certificates." },
  { q: "Can I learn with AI?", a: "Yes. EDGE AI Mentor provides personalized roadmaps, code doubt-solving, resume score feedback, and interview coaching." },
  { q: "Are live mentors available?", a: "Yes. Weekly live group mentorship sessions are conducted by active software architects, designers, and managers." },
  { q: "Can beginners join?", a: "Absolutely. Our learning paths start from programming basics and proceed systematically to advanced concepts." },
  { q: "Do you provide internships?", a: "Yes. Eligible students with high Career Scores get matching internship calls from our hiring partners." },
  { q: "What programming languages are taught?", a: "We cover JavaScript, Python, Java, SQL, C++, and related ecosystem tools depending on your track." },
  { q: "Does EDGE³ prepare students for product-based companies?", a: "Yes. Our interview preparation module focuses heavily on DSA, System Design, portfolio projects, and soft-skill prep." }
];

export const FaqSection = () => {
  const [expanded, setExpanded] = useState(false);
  const handleChange = (panel) => (e, isExp) => setExpanded(isExp ? panel : false);

  return (
    <Box sx={{ py: 10, position: 'relative' }}>
      <Container maxWidth="md">
        <SectionTitle title="Frequently Asked Questions" subtitle="Support" />
        <Box display="flex" flexDirection="column" gap={1.5}>
          {faqs.map((faq, idx) => (
            <Accordion 
              key={idx} 
              expanded={expanded === `panel${idx}`} 
              onChange={handleChange(`panel${idx}`)}
              sx={{
                background: 'rgba(15, 23, 42, 0.4)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '8px !important',
                '&:before': { display: 'none' },
                boxShadow: 'none',
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#10b981' }} />}>
                <Typography sx={{ fontWeight: 700, color: '#fff' }}>{faq.q}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <Typography color="text.secondary" variant="body2" sx={{ lineHeight: 1.6 }}>{faq.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FaqSection;
