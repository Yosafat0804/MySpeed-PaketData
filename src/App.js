import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Login from './components/Login';
import Packages from './components/Packages';
import Transactions from './components/Transactions';
import Cart from './components/Cart';
import Dashboard from './components/Dashboard';
import Customers from './components/Customers';
import Notifier from './components/Notifier';
import { Box } from '@mui/material';

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem('ms_user');
    if (saved) {
      const u = JSON.parse(saved);
      setUser(u);
      if (location.pathname === '/') {
        navigate('/dashboard');
      }
    }
  }, [location.pathname, navigate]);

  const handleLogin = (u) => {
    setUser(u);
    localStorage.setItem('ms_user', JSON.stringify(u));
    navigate('/dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ms_user');
    navigate('/');
  };

  return (
    <Box className="app-root">
      <Notifier />
      <Routes>
        <Route path="/" element={<Login onLogin={handleLogin} />} />
        <Route path="/dashboard" element={<Dashboard user={user} onLogout={handleLogout} />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/packages" element={<Packages user={user} onLogout={handleLogout} />} />
        <Route path="/paket-data" element={<Packages user={user} onLogout={handleLogout} />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/cart" element={<Cart user={user} onLogout={handleLogout} />} />
      </Routes>
    </Box>
  );
}

export default App;
