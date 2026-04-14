"use client";
import { Box, TextField, Button, MenuItem, Typography, Paper } from '@mui/material';
import { useState } from 'react';
import { createClient } from '@/lib/supabase';

export default function AdminUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: '', category: 'AL-maths' });
  const supabase = createClient();

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);

    // 1. Upload to Cloudinary via unsigned preset or API route
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "your_unsigned_preset"); 

    const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/upload`, {
      method: "POST",
      body: data
    });
    const fileData = await res.json();

    // 2. Save URL to Supabase
    await supabase.from('resources').insert({
      title: formData.title,
      category_slug: formData.category,
      file_url: fileData.secure_url
    });

    setLoading(false);
    alert("Resource shared successfully!");
  };

  return (
    <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
      <Paper sx={{ p: 4, maxWidth: 600, width: '100%' }}>
        <Typography variant="h5" sx={{ mb: 3 }}>Upload New Resource</Typography>
        
        <Box sx={{ display: 'grid', gap: 3 }}>
          <TextField 
            label="Title" 
            fullWidth 
            onChange={(e) => setFormData({...formData, title: e.target.value})} 
          />
          
          <TextField
            select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            <MenuItem value="AL-maths">A/L Maths</MenuItem>
            <MenuItem value="Job-banking">Job: Banking</MenuItem>
          </TextField>

          <Button variant="contained" component="label">
            Select PDF/Image
            <input type="file" hidden onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </Button>

          {file && <Typography variant="caption">{file.name}</Typography>}

          <Button 
            variant="contained" 
            color="success" 
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? "Uploading..." : "Publish Resource"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}