

import { useState } from 'react';
import { loginApi, signupApi } from '../api/auth';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, TextField, Button, Alert, Paper, InputAdornment, Tabs, Tab, CircularProgress } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from '@mui/icons-material/Email';
import PersonAddIcon from '@mui/icons-material/PersonAdd';


export default function Login() {
  const [tab, setTab] = useState(0); // 0: login, 1: signup
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleTab = (e, v) => {
    setTab(v);
    setErr('');
    setEmail('');
    setPassword('');
  };

  const validate = () => {
    if (!email || !password) return 'Email and password required';
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Invalid email format';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    const validationError = validate();
    if (validationError) {
      setErr(validationError);
      return;
    }
    setLoading(true);
    try {
      let data;
      if (tab === 0) {
        ({ data } = await loginApi(email, password));
      } else {
        ({ data } = await signupApi(email, password));
      }
      localStorage.setItem('token', data.token);
      nav('/dashboard');
    } catch (e) {
      setErr(e?.response?.data?.message || (tab === 0 ? 'Login failed' : 'Signup failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Tabs value={tab} onChange={handleTab} centered sx={{ mb: 2 }}>
          <Tab label="Login" icon={<LockIcon />} iconPosition="start" />
          <Tab label="Sign Up" icon={<PersonAddIcon />} iconPosition="start" />
        </Tabs>
        <Typography variant="h4" align="center" gutterBottom color="primary">
          {tab === 0 ? 'Admin Login' : 'Sign Up'}
        </Typography>
        {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}
        <Box component="form" onSubmit={submit}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={e => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={password}
            onChange={e => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2, py: 1.5, fontWeight: 'bold', fontSize: 18 }} disabled={loading}>
            {tab === 0 ? <LockIcon sx={{ mr: 1 }} /> : <PersonAddIcon sx={{ mr: 1 }} />}
            {tab === 0 ? 'Login' : 'Sign Up'}
            {loading && <CircularProgress size={24} sx={{ ml: 2 }} />}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
