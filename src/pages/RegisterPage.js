import React, { useState } from 'react';
import { Button, TextField, Container, Typography, Box, Alert, Paper } from '@mui/material';
import { registerUser } from '../api';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

export default function RegisterPage() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (senha.length < 6) {
        setError("A senha deve ter no mínimo 6 caracteres.");
        return;
    }
    try {
      await registerUser({ nome, email, senha });
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError('Erro ao registrar. O email pode já estar em uso.');
    }
  };
  
  if (success) {
    return (
        <Container component="main" maxWidth="xs">
            <Alert severity="success" sx={{ width: '100%', mt: 8 }}>
                Usuário registrado com sucesso! Redirecionando para o login...
            </Alert>
        </Container>
    )
  }

  return (
    <Container component="main" maxWidth="xs">
      <Paper elevation={6} sx={{ mt: 8, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h5">Criar Conta</Typography>
        {error && <Alert severity="error" sx={{ width: '100%', mt: 2 }}>{error}</Alert>}
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField margin="normal" required fullWidth id="nome" label="Nome" name="nome" autoComplete="name" autoFocus value={nome} onChange={(e) => setNome(e.target.value)} />
          <TextField margin="normal" required fullWidth id="email" label="Email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField margin="normal" required fullWidth name="password" label="Senha" type="password" id="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
          <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, mb: 2 }}>Registrar</Button>
           <Typography variant="body2" align="center">
            Já tem uma conta?{' '}
            <RouterLink to="/login" style={{ textDecoration: 'none', color: '#f44336' }}>
              Faça o login
            </RouterLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
