import React, { useEffect, useState } from 'react';
import { Snackbar, Alert } from '@mui/material';

export default function Notifier() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [severity, setSeverity] = useState('success');

  useEffect(() => {
    const handler = (e) => {
      const d = e && e.detail ? e.detail : { message: String(e) };
      setMsg(d.message || 'Done');
      setSeverity(d.severity || 'success');
      setOpen(true);
    };
    window.addEventListener('notify', handler);
    return () => window.removeEventListener('notify', handler);
  }, []);

  return (
    <Snackbar open={open} autoHideDuration={3500} onClose={() => setOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
      <Alert onClose={() => setOpen(false)} severity={severity} sx={{ width: '100%' }}>
        {msg}
      </Alert>
    </Snackbar>
  );
}
