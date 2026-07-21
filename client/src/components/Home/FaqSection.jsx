import React, { useState } from 'react';
import { Box, Container, Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

const faqs = [
  { q: "Is this database connection secure?", a: "Yes, database connection strings are fully parameterized through environmental variables (.env files) on both the client and server packages, keeping your credentials safe." },
  { q: "How are certifications issued?", a: "Certifications are unlocked automatically once a student's enrollment completion progress hits 100% (marking all syllabus modules complete)." },
  { q: "What is the 150 lines of code rule?", a: "To prevent generated spaghetti code and facilitate easy edits, no file in the entire repository exceeds 150 lines. Files are split logically into clean services, models, validators, or components." },
  { q: "Is there mock database seed data?", a: "Yes. The backend has a seeder script located at server/utils/seeder.js which inserts sample developer courses and user roles directly into MongoDB." }
];

export const FaqSection = () => {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box sx={{ py: 10, position: 'relative' }}>
      <Container maxWidth="md">
        <SectionTitle title="Frequently Asked Questions" subtitle="Support" />
        <Box display="flex" flexDirection="column" gap={2}>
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
                <Typography color="text.secondary" variant="body2">{faq.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
};
export default FaqSection;
