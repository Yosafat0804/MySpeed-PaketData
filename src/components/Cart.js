import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, List, ListItem, ListItemText, Button } from '@mui/material';
import api from '../api';

export default function Cart({ user, onLogout }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const c = JSON.parse(localStorage.getItem('ms_cart') || '[]');
    setCart(c);
  }, []);

  const total = cart.reduce((s, p) => s + (p.price || 0), 0);

  const handleCheckout = async () => {
    if (!user) {
      alert('Silakan login terlebih dahulu');
      return;
    }
    const payload = {
      userId: user.id,
      items: cart.map(c => ({ id: c.id, name: c.name, price: c.price })),
      total,
      date: new Date().toISOString()
    };
    await api.post('/transactions', payload);
    localStorage.removeItem('ms_cart');
    setCart([]);
    alert('Transaksi berhasil');
  };

  return (
    <Container>
      <Box sx={{ my: 4 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Keranjang</Typography>
        <List>
          {cart.map((p, idx) => (
            <ListItem key={idx} divider>
              <ListItemText primary={p.name} secondary={`Rp ${p.price.toLocaleString('id-ID')}`} />
            </ListItem>
          ))}
        </List>
        <Typography sx={{ mt: 2, fontWeight: 700 }}>Total: Rp {total.toLocaleString('id-ID')}</Typography>
        <Button variant="contained" sx={{ mt: 2 }} onClick={handleCheckout}>Checkout</Button>
      </Box>
    </Container>
  );
}
