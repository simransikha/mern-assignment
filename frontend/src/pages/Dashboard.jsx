

import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Container, Typography, Box, Button, Stack, Paper, Card, CardContent, Avatar, List, ListItem, ListItemText, ListItemAvatar } from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PersonIcon from '@mui/icons-material/Person';
import { listAgentsApi } from '../api/agents';


export default function Dashboard() {
  const [agents, setAgents] = useState([]);
  useEffect(() => {
    async function fetchAgents() {
      const { data } = await listAgentsApi();
      setAgents(data);
    }
    fetchAgents();
  }, []);

  return (
    <Container maxWidth="md">
      <Paper elevation={2} sx={{ p: 4, mt: 6 }}>
        <Typography variant="h3" align="center" gutterBottom color="primary">Dashboard</Typography>
        <Stack direction="row" spacing={4} justifyContent="center" sx={{ mt: 4 }}>
          <Button component={Link} to="/agents" variant="contained" color="primary" size="large" startIcon={<GroupIcon />} sx={{ px: 4, py: 2, fontWeight: 'bold', fontSize: 18 }}>
            Agents
          </Button>
          <Button component={Link} to="/upload" variant="contained" color="secondary" size="large" startIcon={<CloudUploadIcon />} sx={{ px: 4, py: 2, fontWeight: 'bold', fontSize: 18 }}>
            Upload & Distribute
          </Button>
        </Stack>
        <Box sx={{ mt: 6 }}>
          <Card elevation={1} sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h5" color="primary" gutterBottom>Quick Stats</Typography>
              <Typography variant="body1">Total Agents: {agents.length}</Typography>
              {/* Add more stats here if needed */}
            </CardContent>
          </Card>
          <Card elevation={1}>
            <CardContent>
              <Typography variant="h6" color="secondary" gutterBottom>Recent Agents</Typography>
              <List>
                {agents.slice(-5).reverse().map(a => (
                  <ListItem key={a._id}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <PersonIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={a.name} secondary={a.email} />
                  </ListItem>
                ))}
                {agents.length === 0 && (
                  <Typography color="text.secondary">No agents found.</Typography>
                )}
              </List>
              <Button component={Link} to="/agents" variant="outlined" color="primary" sx={{ mt: 2 }}>
                Add Agent
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Paper>
    </Container>
  );
}
