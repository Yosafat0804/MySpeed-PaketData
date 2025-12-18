import React, { useState } from 'react';
import { Box, Grid, Typography, TextField, Button, Checkbox, FormControlLabel, Link } from '@mui/material';
import api from '../api';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const resp = await api.get(`/users?username=${encodeURIComponent(username)}`);
      const users = resp.data;
      if (users.length && users[0].password === password) {
        onLogin({ id: users[0].id, username: users[0].username });
      } else {
        setError('Username atau password salah');
      }
    } catch (err) {
      setError('Gagal menghubungi server');
    }
  };

  return (
    <Grid container sx={{ minHeight: '100vh' }}>
      <Grid
        item
        xs={6}
        sx={{
          background: 'linear-gradient(180deg,#1e50c8,#2658c9)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Box textAlign="center">
          <Box sx={{ width: 96, height: 96, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.12)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <Typography variant="h4">MS</Typography>
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>My Speed</Typography>
          <Typography sx={{ opacity: 0.9, mt: 1 }}>Sistem Manajemen Paket Data Internet</Typography>
          <Typography sx={{ mt: 4, maxWidth: 280, mx: 'auto', opacity: 0.85 }}>Kelola customer, paket, dan transaksi dengan mudah dan efisien</Typography>
        </Box>
      </Grid>

      <Grid item xs={6} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        {/* decorative circles */}
        <Box sx={{ position: 'absolute', top: 40, left: 60, width: 56, height: 56, borderRadius: '50%', bgcolor: '#f2f7ff', opacity: 0.6 }} />
        <Box sx={{ position: 'absolute', bottom: 40, right: 80, width: 120, height: 120, borderRadius: '50%', bgcolor: '#f5f8ff', opacity: 0.8 }} />

        <Box sx={{ width: 520, position: 'relative', zIndex: 2 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, textAlign: 'center' }}>Selamat Datang!</Typography>
          <Typography sx={{ color: 'text.secondary', mb: 4, textAlign: 'center' }}>Silakan login untuk melanjutkan ke dashboard</Typography>

          <Box component="form" onSubmit={submit}>
            <Box sx={{ mb: 1 }}>
              <Typography sx={{ fontSize: 13, fontWeight: 600, mb: 0.5 }}>Username atau Email</Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Masukkan username atau email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                sx={{ mb: 2 }}
                InputProps={{
                  sx: {
                    borderRadius: 2,
                    background: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#e6edf8'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#cfe0ff'
                    },
                    '& .MuiOutlinedInput-input::placeholder': {
                      color: '#bfcfe9'
                    }
                  }
                }}
              />
            </Box>

            <Box sx={{ mb: 1 }}>
              <Typography sx={{ fontSize: 13, fontWeight: 600, mb: 0.5 }}>Password</Typography>
              <TextField
                fullWidth
                size="small"
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{ mb: 1 }}
                InputProps={{
                  sx: {
                    borderRadius: 2,
                    background: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#e6edf8'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#cfe0ff'
                    },
                    '& .MuiOutlinedInput-input::placeholder': {
                      color: '#bfcfe9'
                    }
                  }
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <FormControlLabel sx={{ m: 0 }} control={<Checkbox size="small" />} label={<Typography sx={{ fontSize: 13 }}>Ingat saya</Typography>} />
              <Link href="#" underline="hover" sx={{ fontSize: 13, color: '#3b6df7' }}>Lupa password?</Link>
            </Box>

            {error && <Typography color="error" sx={{ mb: 1 }}>{error}</Typography>}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                textTransform: 'none',
                py: 1.6,
                borderRadius: '12px',
                fontWeight: 700,
                background: 'linear-gradient(90deg,#2b6ef7,#1e50c8)',
                boxShadow: 'none'
              }}
            >
              Login
            </Button>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
}
