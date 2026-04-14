import { createClient } from '@/lib/supabase';
import { Container, Typography, Box, Button, Breadcrumbs } from '@mui/material';
import QuizComponent from '@/components/QuizComponent';
import Link from 'next/link';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import HomeIcon from '@mui/icons-material/Home';

export default async function ViewMcqCategory({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = createClient();

  // 1. Get the current category and its direct children IDs
  const { data: category } = await supabase
    .from('categories')
    .select(`id, name, parent_id`)
    .eq('slug', slug)
    .single();

  if (!category) return <Container sx={{ py: 10 }}><Typography>Category Not Found</Typography></Container>;

  // 2. Find IDs of all sub-categories (so we can show their questions too)
  const { data: subCats } = await supabase
    .from('categories')
    .select('id')
    .eq('parent_id', category.id);

  const categoryIds = [category.id, ...(subCats?.map(c => c.id) || [])];

  // 3. Fetch MCQs belonging to this category OR any of its children
  const { data: questions } = await supabase
    .from('mcqs')
    .select('*')
    .in('category_id', categoryIds);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link href="/" passHref style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}>
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Home
        </Link>
        <Typography color="primary" sx={{ fontWeight: 600 }}>{category.name}</Typography>
      </Breadcrumbs>

      <Typography variant="h3" sx={{ fontWeight: 900, mb: 4, textTransform: 'uppercase' }}>
        {category.name}
      </Typography>

      {questions && questions.length > 0 ? (
        <QuizComponent questions={questions} />
      ) : (
        <Box sx={{ p: 6, textAlign: 'center', bgcolor: 'grey.50', borderRadius: 4 }}>
          <Typography variant="h6" gutterBottom>No Questions Found</Typography>
          <Typography variant="body2" color="text.secondary">
            Try checking a specific sub-category like <b>/mcqs/al-maths</b>
          </Typography>
          <Link href="/" passHref style={{ textDecoration: 'none' }}>
            <Button variant="outlined" startIcon={<ArrowBackIosNewIcon />}>Go Back</Button>
          </Link>
        </Box>
      )}
    </Container>
  );
}