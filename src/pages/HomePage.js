import React from 'react';
import { Container, Typography, Button, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';

export default function HomePage() {
  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', mt: 10 }}>
       <SportsEsportsIcon sx={{ fontSize: 80, color: 'primary.main' }} />
      <Typography variant="h2" component="h1" gutterBottom sx={{ mt: 2 }}>
        Bem-vindo ao LUDI
      </Typography>
      <Typography variant="h5" component="p" color="text.secondary" paragraph>
        Seu catálogo de jogos pessoal. Organize, acompanhe e redescubra sua coleção de forma simples e elegante.
      </Typography>
      <Grid container spacing={2} justifyContent="center" sx={{ mt: 4 }}>
        <Grid item>
          <Button component={RouterLink} to="/login" variant="contained" color="primary" size="large">
            Fazer Login
          </Button>
        </Grid>
        <Grid item>
          <Button component={RouterLink} to="/register" variant="outlined" color="primary" size="large">
            Criar Conta
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
}
