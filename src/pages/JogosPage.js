import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardActions, Button, CircularProgress, Fab, Alert, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getMeusJogos, deleteJogo } from '../api';
import JogoForm from '../components/JogoForm';

export default function JogosPage() {
  const [jogos, setJogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openForm, setOpenForm] = useState(false);
  const [jogoSelecionado, setJogoSelecionado] = useState(null);

  const fetchJogos = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getMeusJogos();
      setJogos(response.data);
    } catch (err) {
      setError('Falha ao carregar os jogos. Faça o login novamente.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJogos();
  }, []);

  const handleOpenForm = (jogo = null) => {
    setJogoSelecionado(jogo);
    setOpenForm(true);
  };

  const handleCloseForm = () => {
    setOpenForm(false);
    setJogoSelecionado(null);
  };

  const handleSave = () => {
    handleCloseForm();
    fetchJogos();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja deletar este jogo?')) {
      try {
        await deleteJogo(id);
        fetchJogos();
      } catch (err) {
        setError('Falha ao deletar o jogo.');
      }
    }
  };

  const getStatusColor = (status) => {
    if (status === 'PLATINADO') return 'primary';
    if (status === 'FINALIZADO') return 'success';
    return 'info';
  }

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Meu Catálogo de Jogos
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={3}>
        {jogos.length > 0 ? jogos.map((jogo) => (
          <Grid item key={jogo.id} xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="h2">{jogo.titulo}</Typography>
                <Chip label={jogo.status} color={getStatusColor(jogo.status)} size="small" sx={{ mb: 1 }} />
                <Typography color="text.secondary">Plataforma: {jogo.plataforma}</Typography>
                <Typography color="text.secondary">Gênero: {jogo.genero}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" startIcon={<EditIcon />} onClick={() => handleOpenForm(jogo)}>Editar</Button>
                <Button size="small" color="warning" startIcon={<DeleteIcon />} onClick={() => handleDelete(jogo.id)}>Deletar</Button>
              </CardActions>
            </Card>
          </Grid>
        )) : (
            <Typography sx={{m: 4, color: 'text.secondary'}}>Você ainda não adicionou nenhum jogo. Clique no '+' para começar.</Typography>
        )}
      </Grid>
      
      <Fab color="primary" aria-label="add" sx={{ position: 'fixed', bottom: 32, right: 32 }} onClick={() => handleOpenForm()}>
        <AddIcon />
      </Fab>

      <JogoForm 
        open={openForm} 
        handleClose={handleCloseForm} 
        jogo={jogoSelecionado}
        onSave={handleSave}
      />
    </Container>
  );
}
