import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';

export default function Navbar({ isLoggedIn, handleLogout }) {
  const navigate = useNavigate();

  const onLogout = () => {
    handleLogout();
    navigate('/');
  };

  return (
    <AppBar component="nav" position="sticky">
      <Toolbar>
        <SportsEsportsIcon sx={{ mr: 1, color: 'primary.main' }} />
        <Typography variant="h6" component={RouterLink} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}>
          LUDI
        </Typography>
        <Box>
          {isLoggedIn ? (
            <>
              <Button component={RouterLink} to="/meus-jogos" sx={{ color: '#fff' }}>
                Meus Jogos
              </Button>
              <Button onClick={onLogout} sx={{ color: '#fff' }}>
                Sair
              </Button>
            </>
          ) : (
            <>
              <Button component={RouterLink} to="/login" sx={{ color: '#fff' }}>
                Login
              </Button>
              <Button component={RouterLink} to="/register" sx={{ color: '#fff' }}>
                Registrar
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
