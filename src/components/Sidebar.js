import React from 'react';
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography, Avatar } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import SimCardIcon from '@mui/icons-material/SimCard';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname || '';

  return (
    <Box sx={{ width: 260, minHeight: '100vh', p: 0, boxSizing: 'border-box', position: 'relative', boxShadow: 'inset 6px 0 0 0 rgba(45,226,255,0.12)' }}>
      <Box sx={{ minHeight: '100vh', overflow: 'visible', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ background: 'linear-gradient(180deg,#1e50c8,#224bb1)', color: 'white', minHeight: '100vh', pt: 6, pb: 4, px: 2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, mb: 4, px: 1 }}>
            <Avatar sx={{ bgcolor: '#2b6ef7', width: 72, height: 72 }}>MS</Avatar>
            <Typography sx={{ fontSize: 15, fontWeight: 800, mt: 1, textAlign: 'center' }}>My Speed</Typography>
          </Box>

          <List component="nav" sx={{ pt: 1 }}>
            <ListItemButton
              onClick={() => navigate('/dashboard')}
              sx={{
                mb: 2,
                borderRadius: 3,
                color: 'white',
                px: 2.5,
                py: 1.4,
                mx: 2,
                width: 'calc(100% - 32px)',
                bgcolor: path.startsWith('/dashboard') ? '#2f6de0' : 'transparent',
                boxShadow: path.startsWith('/dashboard') ? '0 8px 18px rgba(47,109,224,0.14)' : 'none',
                alignItems: 'center'
              }}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: 44, mr: 2, display: 'flex', justifyContent: 'center' }}>
                <Box sx={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: path.startsWith('/dashboard') ? 'rgba(255,255,255,0.08)' : 'transparent', borderRadius: 1 }}>
                  <DashboardIcon sx={{ fontSize: 20 }} />
                </Box>
              </ListItemIcon>
              <ListItemText primary="Dashboard" primaryTypographyProps={{ fontSize: 15, fontWeight: 700, noWrap: true }} sx={{ textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} />
            </ListItemButton>

            <ListItemButton
              onClick={() => navigate('/customers')}
              sx={{
                mb: 1.5,
                borderRadius: 3,
                px: 2.5,
                py: 1.4,
                mx: 2,
                width: 'calc(100% - 32px)',
                color: 'white',
                bgcolor: path.startsWith('/customers') ? '#2f6de0' : 'transparent',
                boxShadow: path.startsWith('/customers') ? '0 8px 18px rgba(47,109,224,0.14)' : 'none',
                alignItems: 'center'
              }}
            >
              <ListItemIcon sx={{ minWidth: 44, mr: 2, display: 'flex', justifyContent: 'center' }}>
                <Box sx={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: path.startsWith('/customers') ? 'rgba(255,255,255,0.08)' : 'transparent', borderRadius: 1 }}>
                  <PersonIcon sx={{ color: '#dbeeff', fontSize: 20 }} />
                </Box>
              </ListItemIcon>
              <ListItemText primary="Data Customer" primaryTypographyProps={{ fontSize: 15, fontWeight: 700, noWrap: true }} sx={{ textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} />
            </ListItemButton>

            <ListItemButton onClick={() => navigate('/paket-data')} sx={{ mb: 1.5, borderRadius: 2, px: 2.5, py: 1.4, mx: 2, width: 'calc(100% - 32px)', color: 'rgba(255,255,255,0.95)', alignItems: 'center', bgcolor: path.startsWith('/paket-data') ? '#2f6de0' : 'transparent', boxShadow: path.startsWith('/paket-data') ? '0 8px 18px rgba(47,109,224,0.14)' : 'none' }}>
              <ListItemIcon sx={{ minWidth: 44, mr: 2, display: 'flex', justifyContent: 'center' }}><SimCardIcon sx={{ color: '#f4c36b', fontSize: 18 }} /></ListItemIcon>
              <ListItemText primary="Paket Data" primaryTypographyProps={{ fontSize: 14, noWrap: true }} sx={{ textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} />
            </ListItemButton>

            <ListItemButton onClick={() => navigate('/transactions')} sx={{ mb: 1.5, borderRadius: 2, px: 2.5, py: 1.4, mx: 2, width: 'calc(100% - 32px)', color: 'rgba(255,255,255,0.95)', alignItems: 'center' }}>
              <ListItemIcon sx={{ minWidth: 44, mr: 2, display: 'flex', justifyContent: 'center' }}><ReceiptLongIcon sx={{ color: '#f4f4f4', fontSize: 18 }} /></ListItemIcon>
              <ListItemText primary="Transaksi" primaryTypographyProps={{ fontSize: 14, noWrap: true }} sx={{ textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} />
            </ListItemButton>
          </List>

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ width: '100%', pb: 4, px: 2 }}>
            <ListItemButton
              sx={{ borderRadius: 6, background: 'linear-gradient(90deg,#8a51b9,#cf6bd8)', color: 'white', px: 2.5, py: 1.4, width: 'calc(100% - 32px)', justifyContent: 'flex-start', mx: 2, boxShadow: '0 6px 12px rgba(138,81,185,0.12)' }}
              onClick={() => {
                try {
                  localStorage.removeItem('ms_user');
                  localStorage.removeItem('ms_cart');
                } catch (e) {
                  // ignore
                }
                navigate('/');
                // reload so App picks up cleared auth state
                window.location.reload();
              }}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: 44, mr: 2, display: 'flex', justifyContent: 'center' }}><LogoutIcon /></ListItemIcon>
              <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: 14, fontWeight: 600, noWrap: true }} sx={{ textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} />
            </ListItemButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

