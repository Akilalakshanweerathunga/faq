import { createClient } from '@/lib/supabase';
import { Container, Typography, Box } from '@mui/material';
import QuizComponent from '@/components/QuizComponent';

export default async function ViewCategory({ params }: { params: { slug: string } }) {
  const supabase = createClient();
  const { data: questions } = await supabase
    .from('mcqs')
    .select('*')
    .eq('category_slug', params.slug);

  return (
    <Container sx={{ py: 6 }}>
      {/* FIX: Moved styling props to sx */}
      <Typography 
        variant="h4" 
        sx={{ 
          mb: 4, 
          textAlign: "center", 
          textTransform: "uppercase" 
        }}
      >
        {params.slug.replace('-', ' ')} Practice
      </Typography>

      <Box sx={{ display: 'grid', gap: 4, maxWidth: 800, mx: 'auto' }}>
        {/* FIX: The QuizComponent is designed to handle the whole list/array 
          to manage the "Score" and "Next" logic. 
        */}
        {questions && questions.length > 0 ? (
          <QuizComponent questions={questions} />
        ) : (
          <Typography>No questions found for this category.</Typography>
        )}
      </Box>
    </Container>
  );
}