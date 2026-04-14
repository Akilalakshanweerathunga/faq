"use client";
import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Container, Stack } from '@mui/material';
import { createClient } from '@/lib/supabase';

export default function AdminUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleUpload = async () => {
    if (!file || !title) return alert("Fill all fields");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "your_preset_name"); // From Cloudinary Settings

    const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/upload`, {
      method: "POST",
      body: formData
    });
    const cloudData = await cloudRes.json();

    const { error } = await supabase.from('resources').insert({
      title,
      file_url: cloudData.secure_url,
      category_slug: 'general'
    });

    setLoading(false);
    if (!error) alert("Resource Published!");
  };

  return (
    <Container maxWidth="sm" sx={{ py: 10 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 4 }}>Upload New PDF Resource</Typography>
        <Stack spacing={3}>
          <TextField label="Resource Title" fullWidth onChange={(e) => setTitle(e.target.value)} />
          <Button variant="outlined" component="label">
            {file ? file.name : "Choose File"}
            <input type="file" hidden onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </Button>
          <Button variant="contained" size="large" onClick={handleUpload} disabled={loading}>
            {loading ? "Uploading..." : "Save to Database"}
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}