"use client";
import { Box, Button, Typography, Paper, Radio, RadioGroup, FormControlLabel } from '@mui/material';
import { useState } from 'react';

export default function McqPlayer({ questions }: { questions: any[] }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const q = questions[currentIdx];

  const handleNext = () => {
    setCurrentIdx((prev) => prev + 1);
    setSelected(null);
    setIsSubmitted(false);
  };

  return (
    <Paper sx={{ p: 4, borderRadius: 3, maxWidth: 700, mx: 'auto' }}>
      <Typography variant="caption" color="text.secondary">
        Question {currentIdx + 1} of {questions.length}
      </Typography>
      <Typography variant="h5" sx={{ my: 2, fontWeight: 600 }}>
        {q.question}
      </Typography>

      <RadioGroup value={selected} onChange={(e) => setSelected(e.target.value)}>
        <Box sx={{ display: 'grid', gap: 2 }}>
          {q.options.map((opt: string, i: number) => (
            <Box 
              key={i}
              sx={{ 
                p: 1, px: 2, borderRadius: 2, border: '1px solid',
                borderColor: isSubmitted && i === q.correct_index ? 'success.main' : 'divider',
                bgcolor: isSubmitted && i === q.correct_index ? 'success.light' : 'transparent'
              }}
            >
              <FormControlLabel 
                value={i.toString()} 
                control={<Radio />} 
                label={opt} 
                disabled={isSubmitted}
              />
            </Box>
          ))}
        </Box>
      </RadioGroup>

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between' }}>
        {!isSubmitted ? (
          <Button variant="contained" onClick={() => setIsSubmitted(true)} disabled={!selected}>
            Check Answer
          </Button>
        ) : (
          <Button variant="outlined" onClick={handleNext} disabled={currentIdx === questions.length - 1}>
            Next Question
          </Button>
        )}
      </Box>
    </Paper>
  );
}