import React from 'react';
import { Card, CardContent, Typography, Button, Box, Divider } from '@mui/material';

export default function PackageCard({ pkg, onEdit, onDelete }) {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 6px 18px rgba(15,34,78,0.04)' }} elevation={0}>
      <CardContent>
        <Typography sx={{ fontWeight: 700, mb: 1 }}>{pkg.name}</Typography>

        <Box sx={{ textAlign: 'center', mb: 1 }}>
          <Typography sx={{ fontSize: 28, fontWeight: 900, color: '#2b6ef7' }}>{pkg.data}</Typography>
          <Typography sx={{ fontWeight: 800, mt: 0.5 }}>Rp {pkg.price.toLocaleString('id-ID')}</Typography>
        </Box>

        <Divider sx={{ my: 1 }} />

        <Box sx={{ color: '#6b7280', fontSize: 13, mb: 2 }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 0.6 }}>✔ Kuota {pkg.data}</Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 0.6 }}>✔ Berlaku 30 hari</Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>✔ Support 4G LTE</Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button onClick={() => onEdit && onEdit(pkg)} sx={{ background: '#f7b500', color: 'white', textTransform: 'none', px: 3, borderRadius: 1 }} variant="contained">Edit</Button>
          <Button onClick={() => onDelete && onDelete(pkg)} sx={{ background: '#f25a5a', color: 'white', textTransform: 'none', px: 3, borderRadius: 1 }} variant="contained">Hapus</Button>
        </Box>
      </CardContent>
    </Card>
  );
}
