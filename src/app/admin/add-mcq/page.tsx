"use client";
import { useState } from 'react';
import { Box, TextField, Button, Typography, MenuItem, Paper, Container } from '@mui/material';
import { createClient } from '@/lib/supabase';
import { CATEGORIES } from '@/lib/constants';

export default function AdminAddMcq() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    question: '',
    options: ['', '', '', ''],
    correct_index: 0,
    category_slug: 'al-maths'
  });

  const supabase = createClient();

  const handleSave = async () => {
    setLoading(true);
    const { error } = await supabase.from('mcqs').insert({
      question: form.question,
      options: form.options,
      correct_index: form.correct_index,
      category_slug: form.category_slug
    });

    if (error) alert(error.message);
    else {
      alert("Question Added Successfully!");
      setForm({ ...form, question: '', options: ['', '', '', ''] });
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper sx={{ p: 4, borderRadius: 3 }}>
       <Typography variant="h5" sx={{ mb: 4 }}>
            Add New MCQ Question
        </Typography>
        
        <Box sx={{ display: 'grid', gap: 3 }}>
          <TextField 
            label="Question" 
            fullWidth multiline rows={3} 
            value={form.question}
            onChange={(e) => setForm({...form, question: e.target.value})}
          />

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            {form.options.map((opt, i) => (
              <TextField 
                key={i} 
                label={`Option ${i + 1}`} 
                value={opt}
                onChange={(e) => {
                  const newOpts = [...form.options];
                  newOpts[i] = e.target.value;
                  setForm({...form, options: newOpts});
                }}
              />
            ))}
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <TextField
              select
              label="Correct Answer"
              value={form.correct_index}
              onChange={(e) => setForm({...form, correct_index: Number(e.target.value)})}
            >
              {form.options.map((_, i) => <MenuItem key={i} value={i}>Option {i+1}</MenuItem>)}
            </TextField>

            <TextField
              select
              label="Category"
              value={form.category_slug}
              onChange={(e) => setForm({...form, category_slug: e.target.value})}
            >
              {[...CATEGORIES.EDU, ...CATEGORIES.JOB].map((c) => (
                <MenuItem key={c.slug} value={c.slug}>{c.name}</MenuItem>
              ))}
            </TextField>
          </Box>

          <Button variant="contained" size="large" onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Post Question'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}