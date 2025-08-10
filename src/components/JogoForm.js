import React, { useState, useEffect } from 'react';
import { Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Checkbox, FormControlLabel, Alert } from '@mui//material';
import { createJogo, updateJogo } from '../api';

const generos = ["ACAO", "AVENTURA", "RPG", "ESTRATEGIA", "ESPORTES", "CORRIDA", "LUTA", "PUZZLE", "TERROR", "INDIE", "PLATAFORMA", "SHOOTER_PRIMEIRA_PESSOA", "RPG_DE_ACAO"];

export default function JogoForm({ open, handleClose, jogo, onSave }) {
  const [formData, setFormData] = useState({
    titulo: '', plataforma: '', genero: '', dataInicio: '', dataFim: '', platinado: false
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setError('');
      if (jogo) {
        setFormData({
          titulo: jogo.titulo || '',
          plataforma: jogo.plataforma || '',
          genero: jogo.genero || '',
          dataInicio: jogo.dataInicio || '',
          dataFim: jogo.dataFim || '',
          platinado: jogo.status === 'PLATINADO'
        });
      } else {
        setFormData({ titulo: '', plataforma: '', genero: '', dataInicio: '', dataFim: '', platinado: false });
      }
    }
  }, [jogo, open]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async () => {
    setError('');
    if (!formData.titulo || !formData.plataforma || !formData.genero || !formData.dataInicio) {
        setError("Título, Plataforma, Gênero e Data de Início são obrigatórios.");
        return;
    }
    const dataParaEnviar = { ...formData, dataFim: formData.dataFim || null };
    try {
      if (jogo) {
        await updateJogo(jogo.id, dataParaEnviar);
      } else {
        await createJogo(dataParaEnviar);
      }
      onSave();
    } catch (err) {
      setError('Erro ao salvar o jogo. Verifique os dados.');
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>{jogo ? 'Editar Jogo' : 'Adicionar Novo Jogo'}</DialogTitle>
      <DialogContent>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <TextField autoFocus margin="dense" name="titulo" label="Título" type="text" fullWidth variant="outlined" value={formData.titulo} onChange={handleChange} />
        <TextField margin="dense" name="plataforma" label="Plataforma" type="text" fullWidth variant="outlined" value={formData.plataforma} onChange={handleChange} />
        <TextField margin="dense" name="genero" label="Gênero" select fullWidth variant="outlined" value={formData.genero} onChange={handleChange}>
            {generos.map(option => <MenuItem key={option} value={option}>{option}</MenuItem>)}
        </TextField>
        <TextField margin="dense" name="dataInicio" label="Data de Início" type="date" fullWidth variant="outlined" value={formData.dataInicio} onChange={handleChange} InputLabelProps={{ shrink: true }} />
        <TextField margin="dense" name="dataFim" label="Data de Fim" type="date" fullWidth variant="outlined" value={formData.dataFim} onChange={handleChange} InputLabelProps={{ shrink: true }} />
        <FormControlLabel control={<Checkbox name="platinado" checked={formData.platinado} onChange={handleChange} />} label="Platinado" />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">{jogo ? 'Salvar Alterações' : 'Criar Jogo'}</Button>
      </DialogActions>
    </Dialog>
  );
}
