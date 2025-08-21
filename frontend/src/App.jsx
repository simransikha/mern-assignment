
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Agents from './pages/Agents';
import Upload from './pages/Upload';
import { AppBar, Toolbar, Typography, Button, Box, Avatar, Stack } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" replace />;
};

function TopBar() {
  const token = localStorage.getItem('token');
  const user = token ? JSON.parse(atob(token.split('.')[1])) : null;
  const nav = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    nav('/');
  };
  if (!token) return null;
  return (
    <AppBar position="static" color="primary" elevation={2}>
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: 64 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', letterSpacing: 1 }} color="inherit">
          MERN Assignment
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar sx={{ bgcolor: 'secondary.main', width: 36, height: 36 }}>
            <PersonIcon />
          </Avatar>
          <Typography variant="body1" sx={{ fontWeight: 500 }} color="inherit">
            {user?.email || 'Logged in'}
          </Typography>
          <Button color="error" variant="contained" onClick={handleLogout} sx={{ fontWeight: 'bold', boxShadow: 1 }}>
            Logout
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TopBar />
      <Box sx={{ mt: 2 }}>
        <Routes>
          <Route path="/" element={<Login/>} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute>} />
          <Route path="/agents" element={<PrivateRoute><Agents/></PrivateRoute>} />
          <Route path="/upload" element={<PrivateRoute><Upload/></PrivateRoute>} />
        </Routes>
      </Box>
    </BrowserRouter>
  );
}
