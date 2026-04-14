import { Box, Typography, Container, Paper, Button, Stack } from '@mui/material';
import Link from 'next/link';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';

export default function HomePage() {
  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ bgcolor: '#f8fafc', py: { xs: 8, md: 12 }, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ fontWeight: 900, textAlign: 'center', mb: 2, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
            Master Your Future.
          </Typography>
          <Typography variant="h6" sx={{ textAlign: 'center', color: 'text.secondary', mb: 4, fontWeight: 400 }}>
            Free access to Sri Lankan Government Gazettes, A/L & O/L Past Papers, and interactive MCQs.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
          gap: 4 
        }}>
          
          {/* Education Card */}
          <Paper elevation={0} sx={{ p: 4, border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1, bgcolor: 'primary.light', borderRadius: 2, color: 'white' }}>
                  <SchoolIcon />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>Education (Grades & Degrees)</Typography>
              </Box>
              
              <Typography color="text.secondary">
                Access structured resources for A/L Streams (Maths, Bio, Commerce), O/L subjects, and University course guides.
              </Typography>
              
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                {/* Fixed: Wrapped Button in Link */}
                <Link href="/mcqs/al" passHref style={{ textDecoration: 'none' }}>
                  <Button fullWidth variant="outlined">A/L MCQs</Button>
                </Link>
                <Link href="/resources/ol" passHref style={{ textDecoration: 'none' }}>
                  <Button fullWidth variant="outlined">O/L Papers</Button>
                </Link>
              </Box>
            </Stack>
          </Paper>

          {/* Jobs Card */}
          <Paper elevation={0} sx={{ p: 4, border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1, bgcolor: 'secondary.main', borderRadius: 2, color: 'white' }}>
                  <WorkIcon />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>Career & Jobs</Typography>
              </Box>
              
              <Typography color="text.secondary">
                Prepare for Government exams, Banking sector entrance tests, and stay updated with the latest Gazette vacancies.
              </Typography>
              
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                {/* Fixed: Wrapped Button in Link */}
                <Link href="/mcqs/banking" passHref style={{ textDecoration: 'none' }}>
                  <Button fullWidth variant="outlined" color="secondary">Banking IQ</Button>
                </Link>
                <Link href="/resources/gazette" passHref style={{ textDecoration: 'none' }}>
                  <Button fullWidth variant="outlined" color="secondary">Gazettes</Button>
                </Link>
              </Box>
            </Stack>
          </Paper>

        </Box>
      </Container>
    </Box>
  );
}