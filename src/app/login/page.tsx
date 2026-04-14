"use client";
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import { useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const supabase = createClient();
  const router = useRouter();

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
    else router.push('/admin/dashboard');
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f4f7f6' }}>
      <Paper sx={{ p: 4, width: 400 }}>
       <Typography variant="h5" sx={{ mb: 4, textAlign: 'center' }}>
            Admin Portal
        </Typography>
        <Box sx={{ display: 'grid', gap: 2 }}>
          <TextField label="Email" onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
          <Button variant="contained" size="large" onClick={handleLogin}>Login</Button>
        </Box>
      </Paper>
    </Box>
  );
}