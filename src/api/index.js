import axios from 'axios';

// URL base da sua API Spring Boot
const apiClient = axios.create({
  baseURL: 'http://localhost:8282/api',
});

// "Interceptor": Ele "intercepta" todas as requisições antes de serem enviadas.
// Sua função é pegar o token do localStorage e adicioná-lo ao cabeçalho.
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- FUNÇÕES DE API ---

// Autenticação
export const loginUser = (credentials) => apiClient.post('/auth/login', credentials);
export const registerUser = (userData) => apiClient.post('/usuarios/registrar', userData);

// Jogos
export const getMeusJogos = () => apiClient.get('/jogos');
export const createJogo = (jogoData) => apiClient.post('/jogos', jogoData);
export const updateJogo = (id, jogoData) => apiClient.put(`/jogos/${id}`, jogoData);
export const deleteJogo = (id) => apiClient.delete(`/jogos/${id}`);

export default apiClient;
