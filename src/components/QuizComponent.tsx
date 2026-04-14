"use client";
import { useState } from 'react';
import { Box, Typography, Button, Paper, Radio, RadioGroup, FormControlLabel, Divider } from '@mui/material';

export default function QuizComponent({ questions }: { questions: any[] }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleNext = () => {
    if (selected === questions[currentStep].correct_index) {
      setScore(score + 1);
    }

    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
      setSelected(null);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <Paper sx={{ p: 5, textAlign: 'center', borderRadius: 4 }}>
        <Typography variant="h4" color="primary" gutterBottom>Quiz Complete!</Typography>
        <Typography variant="h2" sx={{ my: 2 }}>{score} / {questions.length}</Typography>
        <Typography variant="body1" color="text.secondary">
          {score === questions.length ? "Excellent! Perfect Score." : "Keep practicing to improve!"}
        </Typography>
        <Button variant="contained" onClick={() => window.location.reload()}>Try Again</Button>
      </Paper>
    );
  }

  const q = questions[currentStep];

  return (
    <Paper sx={{ p: 4, borderRadius: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="caption">QUESTION {currentStep + 1} OF {questions.length}</Typography>
        <Typography variant="caption" color="primary">SCORE: {score}</Typography>
      </Box>
      
      <Typography variant="h6">{q.question}</Typography>
      
      <RadioGroup value={selected} onChange={(e) => setSelected(parseInt(e.target.value))}>
        <Box sx={{ display: 'grid', gap: 1.5 }}>
          {q.options.map((opt: string, i: number) => (
            <Box key={i} sx={{ 
              border: '1px solid', 
              borderColor: selected === i ? 'primary.main' : 'divider',
              borderRadius: 2, px: 2, bgcolor: selected === i ? 'primary.light' : 'transparent'
            }}>
              <FormControlLabel value={i} control={<Radio />} label={opt} sx={{ width: '100%', py: 1 }} />
            </Box>
          ))}
        </Box>
      </RadioGroup>

      <Button 
        fullWidth variant="contained" size="large" sx={{ mt: 4 }}
        disabled={selected === null} onClick={handleNext}
      >
        {currentStep + 1 === questions.length ? "Finish Quiz" : "Next Question"}
      </Button>
    </Paper>
  );
}