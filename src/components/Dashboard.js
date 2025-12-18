import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Grid, Paper, Container, Table, TableBody, TableCell, TableHead, TableRow, Button, Chip, Avatar } from '@mui/material';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import ReceiptLongIconIcon from '@mui/icons-material/ReceiptLong';
import Sidebar from './Sidebar';
import api from '../api';

function StatCard({ title, value, sub, icon }) {
  return (
    <Paper sx={{ p: 3, borderRadius: 3, backgroundColor: '#fff', border: '1px solid #eef6fb', boxShadow: 'none', minHeight: 108 }} elevation={0}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
        <Avatar sx={{ bgcolor: '#eef6fb', color: '#2b6ef7', width: 56, height: 56 }}>
          {icon}
        </Avatar>

        <Box sx={{ flex: 1 }}>
          <Typography sx={{ color: '#7b8794', fontSize: 13 }}>{title}</Typography>
          <Typography sx={{ fontWeight: 800, fontSize: 28, lineHeight: 1 }}>{value}</Typography>
          {sub && <Typography sx={{ color: '#2ebd6e', fontSize: 12, mt: 0.5 }}>{sub}</Typography>}
        </Box>
      </Box>
    </Paper>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [paketCount, setPaketCount] = useState(0);
  // state for today's transactions
  const [transactionsToday, setTransactionsToday] = useState(0);

  useEffect(() => {
    fetchData();
    // listen for global data updates and refetch when they occur
    const handler = () => fetchData();
    window.addEventListener('dataUpdated', handler);
    return () => window.removeEventListener('dataUpdated', handler);
  }, []);

  const fetchData = async () => {
    const [tRes, pRes] = await Promise.all([api.get('/transactions'), api.get('/packages')]);
    const tx = tRes.data || [];
    setTransactions(tx);
    // Count unique customers appearing in transactions
    const uniqueCustomers = new Set(tx.map((t) => (t.customer || '').toString().trim()));
    setTotalCustomers(uniqueCustomers.size);
    setPaketCount((pRes.data || []).length);
    // compute today's transactions
    const today = new Date().toISOString().slice(0,10);
    const todayCount = (tx || []).filter(x => x.date === today).length;
    // store today count in a derived state variable
    setTransactionsToday(todayCount);
  };

  

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />

      <Box sx={{ flex: 1, backgroundColor: '#f6f8fb', minHeight: '100vh', p: 0 }}>
        <Container maxWidth={false} disableGutters sx={{ maxWidth: 1100, mx: 'auto', px: 4, pt: 6 }}>
          <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5, fontSize: '34px' }}>Dashboard Overview</Typography>
          <Typography sx={{ color: '#7b8794', mb: 3, fontSize: 14 }}>Selamat datang di sistem manajemen MySpeed</Typography>

          <Grid container spacing={4} sx={{ mb: 4 }} justifyContent="center">
            <Grid item xs={12} md={4}>
              <StatCard title="Total Customer" value={totalCustomers.toLocaleString()} sub="↑ 12% dari bulan lalu" icon={<PeopleAltIcon />} />
            </Grid>
            <Grid item xs={12} md={4}>
              <StatCard title="Paket Aktif" value={paketCount} sub="Paket tersedia" icon={<Inventory2Icon />} />
            </Grid>
            <Grid item xs={12} md={4}>
              <StatCard title="Transaksi Hari Ini" value={transactionsToday} sub="↑ 8% dari kemarin" icon={<ReceiptLongIconIcon />} />
            </Grid>
          </Grid>
          <Paper sx={{ p: 3, borderRadius: 3, backgroundColor: '#fff', border: '1px solid #e9f0f6', boxShadow: '0 6px 18px rgba(15,34,78,0.04)' }} elevation={0}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Transaksi Terbaru</Typography>
              <Button size="small" variant="contained" onClick={() => navigate('/transactions')} sx={{ textTransform: 'none', background: '#2b6ef7', borderRadius: 2, px: 2.5, py: 0.8 }}>Lihat Semua</Button>
            </Box>

            <Table sx={{ minWidth: 700 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, borderBottom: 'none' }}>Customer</TableCell>
                  <TableCell sx={{ fontWeight: 700, borderBottom: 'none' }}>Paket</TableCell>
                  <TableCell sx={{ fontWeight: 700, borderBottom: 'none' }}>Harga</TableCell>
                  <TableCell sx={{ fontWeight: 700, borderBottom: 'none' }}>Tanggal</TableCell>
                  <TableCell sx={{ fontWeight: 700, borderBottom: 'none' }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.map((t, idx) => (
                  <TableRow key={t.id} sx={{ bgcolor: idx % 2 === 0 ? '#fbfdff' : 'transparent', '& > *': { borderBottom: 'none', py: 2 } }}>
                    <TableCell sx={{ width: 240 }}>{t.customer}</TableCell>
                    <TableCell>{t.paket}</TableCell>
                    <TableCell>Rp {t.price.toLocaleString('id-ID')}</TableCell>
                    <TableCell>{t.date}</TableCell>
                    <TableCell>
                      <Chip label={t.status} color={t.status === 'Berhasil' ? 'success' : 'warning'} size="small" sx={{ borderRadius: 3, textTransform: 'capitalize' }} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}
