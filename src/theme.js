import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark', // Habilita o tema escuro
    primary: {
      main: '#f44336', // Vermelho para detalhes e botões principais
    },
    background: {
      default: '#212121', // Fundo principal cinza bem escuro
      paper: '#424242',   // Fundo de "papéis" como cards, um cinza mais claro
    },
    text: {
      primary: '#ffffff',
      secondary: '#bdbdbd',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h2: { fontWeight: 700 },
    h4: { fontWeight: 700 },
  },
});

export default theme;
