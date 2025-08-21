
import { useEffect, useState } from 'react';
import { createAgentApi, listAgentsApi } from '../api/agents';

import { Container, Typography, TextField, Button, Paper, Box, Stack, List, ListItem, ListItemText, Avatar, ListItemAvatar, Alert } from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PersonIcon from '@mui/icons-material/Person';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Link } from 'react-router-dom';

export default function Agents() {

  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name:'', email:'', mobile:'', password:'' });
  const [success, setSuccess] = useState(false);
  const [err, setErr] = useState('');
  const load = async () => {
    const { data } = await listAgentsApi();
    setList(data);
  };
  useEffect(()=>{ load(); }, []);

  const validate = () => {
    if (!form.name || !form.email || !form.mobile || !form.password) return 'All fields required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return 'Invalid email format';
    if (form.password.length < 6) return 'Password must be at least 6 characters';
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
    try {
      await createAgentApi(form);
      setForm({ name:'', email:'', mobile:'', password:'' });
      setSuccess(true);
      load();
      setTimeout(() => setSuccess(false), 3000);
    } catch (e) {
      setErr(e?.response?.data?.message || 'Failed to add agent');
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={2} sx={{ p: 4, mt: 6 }}>
  <Typography variant="h3" align="center" gutterBottom color="primary">Agents</Typography>
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Agent added successfully!
            <Button component={Link} to="/dashboard" startIcon={<DashboardIcon />} size="small" sx={{ ml: 2 }}>Dashboard</Button>
            <Button component={Link} to="/upload" startIcon={<CloudUploadIcon />} size="small" sx={{ ml: 2 }}>Upload Leads</Button>
          </Alert>
        )}
        {err && (
          <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>
        )}
        <Box component="form" onSubmit={submit} sx={{ mb: 4 }}>
          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <Button component={Link} to="/dashboard" variant="outlined" startIcon={<DashboardIcon />}>Dashboard</Button>
            <Button component={Link} to="/upload" variant="outlined" startIcon={<CloudUploadIcon />}>Upload Leads</Button>
          </Stack>
          <Stack spacing={2}>
            <TextField label="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} fullWidth />
            <TextField label="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} fullWidth />
            <TextField label="Mobile (+91...)" value={form.mobile} onChange={e=>setForm({...form, mobile:e.target.value})} fullWidth />
            <TextField label="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} fullWidth />
            <Button type="submit" variant="contained" color="primary" startIcon={<PersonAddIcon />} sx={{ py: 1.5, fontWeight: 'bold', fontSize: 16 }}>Add Agent</Button>
          </Stack>
        </Box>
        <Typography variant="h5" sx={{ mb: 2 }} color="secondary">Agent List</Typography>
        <List>
          {list.map(a => (
            <ListItem key={a._id} divider>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <PersonIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={a.name} secondary={`${a.email}  ${a.mobile}`} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}
