import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, Button, Container, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Drawer, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import api from '../api';
import PackageCard from './PackageCard';
import Sidebar from './Sidebar';
import { sendDataUpdated, sendNotification } from '../broadcast';

export default function Packages({ user, onLogout }) {
  const [packages, setPackages] = useState([]);

  // add / edit states
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ id: '', name: '', data: '', provider: '', price: 0 });

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    const resp = await api.get('/packages');
    setPackages(resp.data || []);
  };

  const openAddModal = () => {
    // next id
    const max = packages.reduce((m, p) => Math.max(m, p.id || 0), 0);
    setForm({ id: max + 1, name: '', data: '', provider: '', price: 0 });
    setOpenAdd(true);
  };

  const submitAdd = async () => {
    // validation
    if (!form.name || form.name.trim().length < 3) return sendNotification('Nama paket minimal 3 karakter', 'warning');
    if (!form.data) return sendNotification('Deskripsi/kuota paket wajib diisi', 'warning');
    if (!form.price || Number(form.price) <= 0) return sendNotification('Harga harus lebih besar dari 0', 'warning');
    await api.post('/packages', form);
    setOpenAdd(false);
    await fetchPackages();
    // notify other pages to refresh
    sendDataUpdated();
    sendNotification('Paket berhasil ditambahkan', 'success');
  };

  const openEditDrawer = (p) => {
    setEditing(p);
    setForm({ id: p.id, name: p.name, data: p.data, provider: p.provider, price: p.price });
    setOpenEdit(true);
  };

  const submitEdit = async () => {
    if (!form.name || form.name.trim().length < 3) return sendNotification('Nama paket minimal 3 karakter', 'warning');
    if (!form.data) return sendNotification('Deskripsi/kuota paket wajib diisi', 'warning');
    if (!form.price || Number(form.price) <= 0) return sendNotification('Harga harus lebih besar dari 0', 'warning');
    await api.put(`/packages/${form.id}`, form);
    setOpenEdit(false);
    setEditing(null);
    await fetchPackages();
    // notify other pages to refresh
    sendDataUpdated();
    sendNotification('Perubahan paket disimpan', 'success');
  };

  const handleDelete = async (p) => {
    if (!confirm(`Hapus paket \"${p.name}\"?`)) return;
    await api.delete(`/packages/${p.id}`);
    await fetchPackages();
    // notify other pages to refresh
    sendDataUpdated();
    sendNotification('Paket dihapus', 'success');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />

      <Box sx={{ flex: 1, backgroundColor: '#f6f8fb', minHeight: '100vh' }}>
        <Container maxWidth={false} disableGutters sx={{ maxWidth: 1100, mx: 'auto', px: 4, pt: 6 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 900, fontSize: 28 }}>Paket Data</Typography>
              <Typography sx={{ color: '#7b8794', fontSize: 13 }}>Kelola semua paket data internet yang tersedia</Typography>
            </Box>

            <Button onClick={openAddModal} variant="contained" sx={{ background: '#2b6ef7', color: 'white', borderRadius: 2, textTransform: 'none' }}>+ Tambah Paket Baru</Button>
          </Box>

          <Grid container spacing={3}>
            {packages.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.id}>
                <PackageCard pkg={p} onEdit={openEditDrawer} onDelete={handleDelete} />
              </Grid>
            ))}
          </Grid>

          {/* Add Modal */}
          <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth maxWidth="sm">
            <DialogTitle>Tambah Paket Baru</DialogTitle>
            <DialogContent>
              <TextField fullWidth label="Nama Paket" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Kuota (mis. 10 GB)" value={form.data} onChange={(e)=>setForm({...form, data: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Provider" value={form.provider} onChange={(e)=>setForm({...form, provider: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Harga" type="number" value={form.price} onChange={(e)=>setForm({...form, price: Number(e.target.value)})} sx={{ mb: 2 }} />
            </DialogContent>
            <DialogActions>
              <Button onClick={()=>setOpenAdd(false)}>Batal</Button>
              <Button variant="contained" onClick={submitAdd}>Simpan</Button>
            </DialogActions>
          </Dialog>

          {/* Edit Drawer */}
          <Drawer anchor="right" open={openEdit} onClose={() => { setOpenEdit(false); setEditing(null); }}>
            <Box sx={{ width: 420, p: 3 }}>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>Edit Paket</Typography>
              <TextField fullWidth label="ID" value={form.id} sx={{ mb: 2 }} disabled />
              <TextField fullWidth label="Nama Paket" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Kuota" value={form.data} onChange={(e)=>setForm({...form, data: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Provider" value={form.provider} onChange={(e)=>setForm({...form, provider: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Harga" type="number" value={form.price} onChange={(e)=>setForm({...form, price: Number(e.target.value)})} sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button variant="contained" color="secondary" onClick={()=>{ setOpenEdit(false); setEditing(null); }}>Tutup</Button>
                <Button variant="contained" onClick={submitEdit}>Simpan Perubahan</Button>
              </Box>
            </Box>
          </Drawer>

        </Container>
      </Box>
    </Box>
  );
}
