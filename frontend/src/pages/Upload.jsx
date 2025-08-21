
import { useState } from 'react';
import { uploadFileApi } from '../api/upload';
import { getLeadsByBatchApi } from '../api/leads';
import { Container, Typography, Paper, Box, Button, Alert, List, ListItem, ListItemText, Stack } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import { Link } from 'react-router-dom';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [batch, setBatch] = useState(null);
  const [leads, setLeads] = useState([]);
  const [err, setErr] = useState('');

  const allowedExt = ['.csv', '.xls', '.xlsx'];
  const validate = () => {
    if (!file) return 'File required';
    const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!allowedExt.includes(ext)) return 'Only csv, xls, xlsx files allowed';
    return '';
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    const validationError = validate();
    if (validationError) {
      setErr(validationError);
      return;
    }
    try {
      const res = await uploadFileApi(file);
      setMsg(res.data.message);
      setBatch(res.data.batchId);

      const leadsRes = await getLeadsByBatchApi(res.data.batchId);
      setLeads(leadsRes.data);
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={2} sx={{ p: 4, mt: 6 }}>
  <Typography variant="h3" align="center" gutterBottom color="primary">Upload & Distribute</Typography>
        <Box component="form" onSubmit={submit} sx={{ mb: 3 }}>
          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <Button component={Link} to="/dashboard" variant="outlined" startIcon={<DashboardIcon />}>Dashboard</Button>
            <Button component={Link} to="/agents" variant="outlined" startIcon={<GroupIcon />}>Agents</Button>
          </Stack>
          <Stack spacing={2}>
            <Button variant="contained" component="label" startIcon={<AssignmentIcon />} sx={{ py: 1.5, fontWeight: 'bold', fontSize: 16 }}>
              Select File
              <input type="file" accept=".csv,.xls,.xlsx" hidden onChange={e=>setFile(e.target.files[0])}/>
            </Button>
            <Button type="submit" variant="contained" color="primary" startIcon={<CloudUploadIcon />} disabled={!file} sx={{ py: 1.5, fontWeight: 'bold', fontSize: 16 }}>Upload</Button>
          </Stack>
        </Box>
    {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}
    {msg && <Alert severity={msg.includes('failed') ? 'error' : 'success'} sx={{ mb: 2 }}>{msg}</Alert>}
        {batch && <Typography variant="subtitle1" sx={{ mb: 2 }}>Batch: {batch}</Typography>}
        <Typography variant="h6" sx={{ mt: 2 }} color="secondary">Leads in this batch</Typography>
        <List>
          {leads.map(l => (
            <ListItem key={l._id} divider>
              <ListItemText primary={l.firstName} secondary={`${l.phone}  ${l.agent?.name || ''}`} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}
