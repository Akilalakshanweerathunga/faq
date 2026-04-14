import type { Metadata } from "next";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import theme from '@/theme';
import Link from 'next/link';
import Script from 'next/script';

export const metadata: Metadata = {
  title: "SL Resources | Job & Education Portal",
  description: "Free MCQ and Resource sharing platform for Sri Lanka",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-1994736773581391" />
      </head>
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <AppBar position="static" elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid', borderColor: 'divider' }}>
                <Container maxWidth="lg">
                  <Toolbar sx={{ justifyContent: 'space-between', px: '0 !important' }}>
                    // Inside your Toolbar in layout.tsx

                    <Link href="/" style={{ textDecoration: 'none' }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 800, 
                          color: 'primary.main', 
                          letterSpacing: -0.5 
                        }}
                      >
                        SL RESOURCES
                      </Typography>
                    </Link>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Link href="/mcqs" passHref>
                        <Button color="inherit">Practice MCQs</Button>
                      </Link>
                      
                      <Link href="/resources" passHref>
                        <Button color="inherit">Downloads</Button>
                      </Link>
                      
                      <Link href="/login" passHref>
                        <Button variant="outlined" size="small">Admin</Button>
                      </Link>
                    </Box>
                  </Toolbar>
                </Container>
              </AppBar>
              
              <Box component="main" sx={{ flexGrow: 1 }}>
                {children}
              </Box>
            </Box>
          </ThemeProvider>
        </AppRouterCacheProvider>
        <Script
          id="adsbygoogle-init"
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1994736773581391"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}