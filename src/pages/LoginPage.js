import React, { useState } from 'react';
import { Button, TextField, Container, Typography, Box, Alert, Paper } from '@mui/material';
import { loginUser } from '../api';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const response = await loginUser({ email, senha });
      onLoginSuccess(response.data.token);
      navigate('/meus-jogos');
    } catch (err) {
      setError('Falha no login. Verifique seu email e senha.');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Paper elevation={6} sx={{ mt: 8, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h5">Login</Typography>
        {error && <Alert severity="error" sx={{ width: '100%', mt: 2 }}>{error}</Alert>}
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField margin="normal" required fullWidth id="email" label="Email" name="email" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField margin="normal" required fullWidth name="password" label="Senha" type="password" id="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} />
          <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, mb: 2 }}>Entrar</Button>
          <Typography variant="body2" align="center">
            Não tem uma conta?{' '}
            <RouterLink to="/register" style={{ textDecoration: 'none', color: '#f44336' }}>
              Registre-se
            </RouterLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
