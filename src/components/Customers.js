import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Paper, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, Chip, Stack, InputAdornment, Dialog, DialogTitle, DialogContent, DialogActions, Drawer, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import api from '../api';
import Sidebar from './Sidebar';
import { sendDataUpdated, sendNotification } from '../broadcast';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [q, setQ] = useState('');

  // modal / drawer states
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({ id: '', name: '', phone: '', email: '', address: '', status: 'Aktif' });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const res = await api.get('/customers');
    setCustomers(res.data || []);
  };

  const filtered = customers.filter(c => {
    if (!q) return true;
    const s = q.toLowerCase();
    return c.name.toLowerCase().includes(s) || c.email.toLowerCase().includes(s) || c.id.toLowerCase().includes(s);
  });

  const handleDelete = async (id) => {
    if (!confirm('Hapus customer ini?')) return;
    await api.delete(`/customers/${id}`);
    await fetchCustomers();
    // notify dashboard and other pages
    sendDataUpdated();
    sendNotification('Customer berhasil dihapus', 'success');
  };

  const openAddModal = () => {
    // compute next numeric suffix based on existing customer IDs like 'CST001'
    let max = 0;
    customers.forEach((c) => {
      if (!c || !c.id) return;
      const digits = (c.id || '').toString().replace(/[^0-9]/g, '');
      const n = parseInt(digits, 10);
      if (!isNaN(n) && n > max) max = n;
    });
    const next = max + 1;
    const nextId = `CST${String(next).padStart(3, '0')}`;
    setForm({ id: nextId, name: '', phone: '', email: '', address: '', status: 'Aktif' });
    setOpenAdd(true);
  };

  const submitAdd = async () => {
    // validation
    if (!form.name || form.name.trim().length < 3) return sendNotification('Nama minimal 3 karakter', 'warning');
    const phoneRe = /^[0-9+\- ()]{6,20}$/;
    if (form.phone && !phoneRe.test(form.phone)) return sendNotification('Format nomor telepon tidak valid', 'warning');
    const emailRe = /^\S+@\S+\.\S+$/;
    if (form.email && !emailRe.test(form.email)) return sendNotification('Format email tidak valid', 'warning');
    await api.post('/customers', form);
    setOpenAdd(false);
    await fetchCustomers();
    // notify dashboard and other pages
    sendDataUpdated();
    sendNotification('Customer berhasil ditambahkan', 'success');
  };

  const openEditDrawer = (c) => {
    setEditing(c);
    setForm({ id: c.id, name: c.name, phone: c.phone, email: c.email, address: c.address, status: c.status });
    setOpenEdit(true);
  };

  const submitEdit = async () => {
    if (!form.name || form.name.trim().length < 3) return sendNotification('Nama minimal 3 karakter', 'warning');
    const phoneRe = /^[0-9+\- ()]{6,20}$/;
    if (form.phone && !phoneRe.test(form.phone)) return sendNotification('Format nomor telepon tidak valid', 'warning');
    const emailRe = /^\S+@\S+\.\S+$/;
    if (form.email && !emailRe.test(form.email)) return sendNotification('Format email tidak valid', 'warning');
    await api.put(`/customers/${form.id}`, form);
    setOpenEdit(false);
    setEditing(null);
    await fetchCustomers();
    // notify dashboard and other pages
    sendDataUpdated();
    sendNotification('Perubahan customer disimpan', 'success');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />
      <Box sx={{ flex: 1, backgroundColor: '#f6f8fb', minHeight: '100vh' }}>
        <Container maxWidth="xl" disableGutters sx={{ px: 4, pt: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>Data Customer</Typography>
          <Typography sx={{ color: '#7b8794', mb: 3 }}>Kelola semua data customer MySpeed</Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <TextField
              size="small"
              placeholder="Cari customer..."
              value={q}
              onChange={(e)=>setQ(e.target.value)}
              sx={{ background: '#fff', borderRadius: 1.5, flex: 1, height: 44, '& .MuiInputBase-input': { py: 1 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#9aa6b2' }} />
                  </InputAdornment>
                ),
              }}
            />
            <Button onClick={openAddModal} variant="contained" sx={{ ml: 2, py: 1.1, px: 3.2, textTransform: 'none', bgcolor: '#2f6de0', borderRadius: 1.2, boxShadow: '0 6px 14px rgba(47,109,224,0.12)' }}>+ Tambah Customer</Button>
          </Box>

          <Paper sx={{ p: 0, borderRadius: 3, mt: 1.5, border: '1px solid #e6eef6', overflow: 'hidden', background: '#fff' }} elevation={0}>
            <Box sx={{ px: 3, pt: 2, pb: 3 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, py: 1.5, borderBottom: '1px solid #eef3f7' }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 700, py: 1.5, borderBottom: '1px solid #eef3f7' }}>Nama Lengkap</TableCell>
                    <TableCell sx={{ fontWeight: 700, py: 1.5, borderBottom: '1px solid #eef3f7' }}>No. Telepon</TableCell>
                    <TableCell sx={{ fontWeight: 700, py: 1.5, borderBottom: '1px solid #eef3f7' }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: 700, py: 1.5, borderBottom: '1px solid #eef3f7' }}>Alamat</TableCell>
                    <TableCell sx={{ fontWeight: 700, py: 1.5, borderBottom: '1px solid #eef3f7' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700, py: 1.5, borderBottom: '1px solid #eef3f7' }}>Aksi</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filtered.map((c) => (
                    <TableRow key={c.id} sx={{ '&:hover': { background: '#fbfdff' } }}>
                      <TableCell sx={{ py: 2, borderBottom: '1px solid #f1f4f6' }}>{`#${c.id}`}</TableCell>
                      <TableCell sx={{ py: 2, borderBottom: '1px solid #f1f4f6' }}>{c.name}</TableCell>
                      <TableCell sx={{ py: 2, borderBottom: '1px solid #f1f4f6' }}>{c.phone}</TableCell>
                      <TableCell sx={{ py: 2, borderBottom: '1px solid #f1f4f6' }}>{c.email}</TableCell>
                      <TableCell sx={{ py: 2, borderBottom: '1px solid #f1f4f6' }}>{c.address}</TableCell>
                      <TableCell sx={{ py: 2, borderBottom: '1px solid #f1f4f6' }}>
                        {c.status === 'Aktif' ? (
                          <Chip label={c.status} sx={{ backgroundColor: '#e6fbf0', color: '#2ebd6e', borderRadius: 8, fontWeight: 600, px: 1 }} size="small" />
                        ) : (
                          <Chip label={c.status} sx={{ backgroundColor: '#ffe9ec', color: '#d32f2f', borderRadius: 8, fontWeight: 600, px: 1 }} size="small" />
                        )}
                      </TableCell>
                      <TableCell sx={{ py: 2, borderBottom: '1px solid #f1f4f6' }}>
                        <Stack direction="row" spacing={1}>
                          <Button size="small" variant="contained" sx={{ bgcolor: '#ffb245', color: '#fff', textTransform: 'none', boxShadow: 'none', borderRadius: 1, minWidth: 56, '&:hover': { bgcolor: '#ffa034' } }} onClick={() => openEditDrawer(c)}>Edit</Button>
                          <Button size="small" variant="contained" sx={{ bgcolor: '#ff4d4f', color: '#fff', textTransform: 'none', boxShadow: 'none', borderRadius: 1, minWidth: 56, '&:hover': { bgcolor: '#ff3b3b' } }} onClick={()=>handleDelete(c.id)}>Hapus</Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Paper>

          {/* Add Customer Modal */}
          <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth maxWidth="sm">
            <DialogTitle>Tambah Customer</DialogTitle>
            <DialogContent>
              <TextField fullWidth label="ID" value={form.id} sx={{ mb: 2 }} disabled />
              <TextField fullWidth label="Nama Lengkap" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="No. Telepon" value={form.phone} onChange={(e)=>setForm({...form, phone: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Email" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Alamat" value={form.address} onChange={(e)=>setForm({...form, address: e.target.value})} sx={{ mb: 2 }} />
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select value={form.status} label="Status" onChange={(e)=>setForm({...form, status: e.target.value})}>
                  <MenuItem value="Aktif">Aktif</MenuItem>
                  <MenuItem value="Nonaktif">Nonaktif</MenuItem>
                </Select>
              </FormControl>
            </DialogContent>
            <DialogActions>
              <Button onClick={()=>setOpenAdd(false)}>Batal</Button>
              <Button variant="contained" onClick={submitAdd}>Simpan</Button>
            </DialogActions>
          </Dialog>

          {/* Edit Drawer */}
          <Drawer anchor="right" open={openEdit} onClose={() => { setOpenEdit(false); setEditing(null); }}>
            <Box sx={{ width: 420, p: 3 }}>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>Detail / Edit Customer</Typography>
              <TextField fullWidth label="ID" value={form.id} sx={{ mb: 2 }} disabled />
              <TextField fullWidth label="Nama Lengkap" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="No. Telepon" value={form.phone} onChange={(e)=>setForm({...form, phone: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Email" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Alamat" value={form.address} onChange={(e)=>setForm({...form, address: e.target.value})} sx={{ mb: 2 }} />
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Status</InputLabel>
                <Select value={form.status} label="Status" onChange={(e)=>setForm({...form, status: e.target.value})}>
                  <MenuItem value="Aktif">Aktif</MenuItem>
                  <MenuItem value="Nonaktif">Nonaktif</MenuItem>
                </Select>
              </FormControl>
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
