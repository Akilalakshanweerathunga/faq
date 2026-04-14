"use client";
import { useEffect, useState } from 'react';
import { Box, Typography, Container, Card, CardContent, Button, Stack, Chip } from '@mui/material';
import { createClient } from '@/lib/supabase';

export default function ResourceCenter() {
  const [resources, setResources] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const fetchRes = async () => {
      const { data } = await supabase.from('resources').select('*');
      setResources(data || []);
    };
    fetchRes();
  }, []);

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" sx={{mb: 4, fontWeight: '800'}}>
        Resource Library
      </Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 3 }}>
        {resources.map((res) => (
          <Card key={res.id} variant="outlined">
            <CardContent>
                <Chip label={res.category_slug} size="small" color="primary" sx={{ mb: 1 }} />
                <Typography variant="h6" gutterBottom>{res.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {res.description}
                </Typography>
                <Button variant="outlined" fullWidth href={res.file_url} target="_blank">
                    Download PDF
                </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}