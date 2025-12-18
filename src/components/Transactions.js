import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Button, Paper, Table, TableHead, TableRow, TableCell, TableBody, Chip, TextField, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, Drawer, Select, InputLabel, FormControl } from '@mui/material';
import Sidebar from './Sidebar';
import api from '../api';
import { sendDataUpdated, sendNotification } from '../broadcast';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // modal/drawer state
  const [openAdd, setOpenAdd] = useState(false);
  const [openDetail, setOpenDetail] = useState(false);
  const [form, setForm] = useState({ id: '', customer: '', paket: '', price: 0, date: '', method: '', status: 'Berhasil' });

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    const resp = await api.get('/transactions');
    setTransactions(resp.data || []);
  };

  // ensure a customer exists for a given name; create if missing
  const ensureCustomerExists = async (name) => {
    if (!name) return null;
    const res = await api.get('/customers');
    const list = res.data || [];
    const found = list.find(c => (c.name || '').toLowerCase().trim() === name.toLowerCase().trim());
    if (found) return found;

    // compute next numeric suffix like CST001
    let max = 0;
    list.forEach((c) => {
      if (!c || !c.id) return;
      const digits = (c.id || '').toString().replace(/[^0-9]/g, '');
      const n = parseInt(digits, 10);
      if (!isNaN(n) && n > max) max = n;
    });
    const next = max + 1;
    const nextId = `CST${String(next).padStart(3, '0')}`;
    const newCustomer = { id: nextId, name: name, phone: '', email: '', address: '', status: 'Aktif' };
    await api.post('/customers', newCustomer);
    return newCustomer;
  };

  const filtered = transactions.filter((t) => {
    const q = query.trim().toLowerCase();
    const matchesQ = !q || (t.customer || '').toLowerCase().includes(q) || (t.paket || '').toLowerCase().includes(q) || (t.id || '').toString().toLowerCase().includes(q);
    const matchesStatus = !statusFilter || t.status === statusFilter;
    return matchesQ && matchesStatus;
  });

  const openAddModal = () => {
    // next id
    const max = transactions.reduce((m, x) => Math.max(m, x.id || 0), 0);
    setForm({ id: max + 1, customer: '', paket: '', price: 0, date: new Date().toISOString().slice(0,10), method: 'Transfer Bank', status: 'Berhasil' });
    setOpenAdd(true);
  };

  const submitAdd = async () => {
    if (!form.customer || !form.paket) return sendNotification('Customer dan Paket wajib diisi', 'warning');
    if (!form.price || Number(form.price) <= 0) return sendNotification('Harga harus lebih besar dari 0', 'warning');
    // basic sanitization
    form.customer = form.customer.trim();
    form.paket = form.paket.trim();
    await api.post('/transactions', form);
    setOpenAdd(false);
    // ensure customer exists so it appears in Data Customer
    await ensureCustomerExists(form.customer);
    await fetchTransactions();
    // notify other pages (dashboard, lists) to refresh
    sendDataUpdated();
    sendNotification('Transaksi berhasil ditambahkan', 'success');
  };

  const openDetailDrawer = (t) => {
    setForm({ ...t });
    setOpenDetail(true);
  };

  const submitEdit = async () => {
    if (!form.customer || !form.paket) return sendNotification('Customer dan Paket wajib diisi', 'warning');
    if (!form.price || Number(form.price) <= 0) return sendNotification('Harga harus lebih besar dari 0', 'warning');
    form.customer = form.customer.trim();
    form.paket = form.paket.trim();
    await api.put(`/transactions/${form.id}`, form);
    setOpenDetail(false);
    // ensure customer exists if name was changed
    await ensureCustomerExists(form.customer);
    await fetchTransactions();
    // notify other pages to refresh
    sendDataUpdated();
    sendNotification('Perubahan transaksi disimpan', 'success');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />

      <Box sx={{ flex: 1, backgroundColor: '#f6f8fb', minHeight: '100vh' }}>
        <Container maxWidth={false} disableGutters sx={{ maxWidth: 1100, mx: 'auto', px: 4, pt: 6 }}>
          <Typography variant="h4" sx={{ fontWeight: 900, mb: 1 }}>Transaksi Customer</Typography>
          <Typography sx={{ color: '#7b8794', mb: 3 }}>Kelola semua transaksi pembelian paket data</Typography>

          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3 }}>
            <TextField size="small" placeholder="Cari transaksi..." value={query} onChange={(e) => setQuery(e.target.value)} sx={{ flex: 1, background: 'white', borderRadius: 1 }} />
            <TextField select size="small" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} sx={{ width: 160, background: 'white', borderRadius: 1 }}>
              <MenuItem value="">Semua Status</MenuItem>
              <MenuItem value="Berhasil">Berhasil</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Gagal">Gagal</MenuItem>
            </TextField>
            <Button variant="contained" onClick={openAddModal} sx={{ background: '#2b6ef7', color: 'white', textTransform: 'none' }}>+ Transaksi Baru</Button>
          </Box>

          <Paper sx={{ p: 2, borderRadius: 3, backgroundColor: '#fff', border: '1px solid #e9f0f6', boxShadow: '0 6px 18px rgba(15,34,78,0.04)' }} elevation={0}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>ID Transaksi</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Paket</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Harga</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Tanggal</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Metode Bayar</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Aksi</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((t) => (
                  <TableRow key={t.id} sx={{ '& > *': { borderBottom: 'none', py: 1.5 } }}>
                    <TableCell>#{t.id.toString().padStart(3, '0')}</TableCell>
                    <TableCell>{t.customer}</TableCell>
                    <TableCell>{t.paket}</TableCell>
                    <TableCell>Rp {t.price.toLocaleString('id-ID')}</TableCell>
                    <TableCell>{t.date}</TableCell>
                    <TableCell><Chip label={t.method || '—'} size="small" sx={{ borderRadius: 2, background: '#e6f0ff' }} /></TableCell>
                    <TableCell>
                      <Chip label={t.status} color={t.status === 'Berhasil' ? 'success' : t.status === 'Gagal' ? 'error' : 'warning'} size="small" sx={{ borderRadius: 3, textTransform: 'capitalize' }} />
                    </TableCell>
                    <TableCell><Button size="small" variant="outlined" onClick={() => openDetailDrawer(t)} sx={{ textTransform: 'none' }}>Detail</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>

          {/* Add Transaction Modal */}
          <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth maxWidth="sm">
            <DialogTitle>Tambah Transaksi</DialogTitle>
            <DialogContent>
              <TextField fullWidth label="Customer" value={form.customer} onChange={(e)=>setForm({...form, customer: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Paket" value={form.paket} onChange={(e)=>setForm({...form, paket: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Harga" type="number" value={form.price} onChange={(e)=>setForm({...form, price: Number(e.target.value)})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Tanggal" type="date" value={form.date} onChange={(e)=>setForm({...form, date: e.target.value})} sx={{ mb: 2 }} InputLabelProps={{ shrink: true }} />
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Metode Bayar</InputLabel>
                <Select value={form.method} label="Metode Bayar" onChange={(e)=>setForm({...form, method: e.target.value})}>
                  <MenuItem value="Transfer Bank">Transfer Bank</MenuItem>
                  <MenuItem value="E-Wallet">E-Wallet</MenuItem>
                  <MenuItem value="Cash">Cash</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Status</InputLabel>
                <Select value={form.status} label="Status" onChange={(e)=>setForm({...form, status: e.target.value})}>
                  <MenuItem value="Berhasil">Berhasil</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Gagal">Gagal</MenuItem>
                </Select>
              </FormControl>
            </DialogContent>
            <DialogActions>
              <Button onClick={()=>setOpenAdd(false)}>Batal</Button>
              <Button variant="contained" onClick={submitAdd}>Simpan</Button>
            </DialogActions>
          </Dialog>

          {/* Detail / Edit Drawer */}
          <Drawer anchor="right" open={openDetail} onClose={() => setOpenDetail(false)}>
            <Box sx={{ width: 420, p: 3 }}>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>Detail Transaksi</Typography>
              <TextField fullWidth label="ID" value={form.id} sx={{ mb: 2 }} disabled />
              <TextField fullWidth label="Customer" value={form.customer} onChange={(e)=>setForm({...form, customer: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Paket" value={form.paket} onChange={(e)=>setForm({...form, paket: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Harga" type="number" value={form.price} onChange={(e)=>setForm({...form, price: Number(e.target.value)})} sx={{ mb: 2 }} />
              <TextField fullWidth label="Tanggal" type="date" value={form.date} onChange={(e)=>setForm({...form, date: e.target.value})} sx={{ mb: 2 }} InputLabelProps={{ shrink: true }} />
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Metode Bayar</InputLabel>
                <Select value={form.method} label="Metode Bayar" onChange={(e)=>setForm({...form, method: e.target.value})}>
                  <MenuItem value="Transfer Bank">Transfer Bank</MenuItem>
                  <MenuItem value="E-Wallet">E-Wallet</MenuItem>
                  <MenuItem value="Cash">Cash</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Status</InputLabel>
                <Select value={form.status} label="Status" onChange={(e)=>setForm({...form, status: e.target.value})}>
                  <MenuItem value="Berhasil">Berhasil</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Gagal">Gagal</MenuItem>
                </Select>
              </FormControl>
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button variant="contained" color="secondary" onClick={()=>setOpenDetail(false)}>Tutup</Button>
                <Button variant="contained" onClick={submitEdit}>Simpan Perubahan</Button>
              </Box>
            </Box>
          </Drawer>

        </Container>
      </Box>
    </Box>
  );
}
