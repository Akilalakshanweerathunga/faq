"use client";
import { Box, Typography, Button, Paper, Container } from '@mui/material';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';

export default function CategoryPage({ params }: { params: { category: string } }) {
  const [items, setItems] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await supabase
        .from('mcqs')
        .select('*')
        .eq('category_slug', params.category);
      setItems(data || []);
    };
    fetchData();
  }, [params.category]);

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', textTransform: 'uppercase' }}>
          {params.category.replace('-', ' ')} MCQs
        </Typography>

        {/* Box as Grid Layout */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
          gap: 3 
        }}>
          {items.map((mcq) => (
            <Paper key={mcq.id} sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>{mcq.question}</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {mcq.options.map((opt: string, i: number) => (
                  <Button 
                    key={i} 
                    variant="outlined" 
                    fullWidth 
                    sx={{ justifyContent: 'flex-start', textAlign: 'left' }}
                  >
                    {opt}
                  </Button>
                ))}
              </Box>
            </Paper>
          ))}
        </Box>
      </Box>
    </Container>
  );
}