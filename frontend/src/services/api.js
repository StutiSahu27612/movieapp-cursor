import axios from 'axios';

// Browser calls the API directly (no CRA proxy). CORS is enabled in the Spring app (CorsConfig).
// Override for other hosts: REACT_APP_API_BASE_URL=https://api.example.com/api/movies
const rawBase = process.env.REACT_APP_API_BASE_URL?.trim();
const API_ROOT = rawBase
  ? rawBase.replace(/\/$/, '')
  : 'http://localhost:8081/api/movies';

const api = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
});

function segment(id) {
  return encodeURIComponent(String(id));
}

function url(path) {
  if (path.startsWith('/')) {
    return `${API_ROOT}${path}`;
  }
  return `${API_ROOT}/${path}`;
}

export const movieService = {
  checkHealth: async () => {
    const response = await api.get(url('/health'));
    return response.data;
  },

  getAllMovies: async () => {
    const response = await api.get(API_ROOT);
    return response.data;
  },

  getMovieById: async (id) => {
    const response = await api.get(url(`/${segment(id)}`));
    return response.data;
  },

  createMovie: async (movie) => {
    const response = await api.post(API_ROOT, movie);
    return response.data;
  },

  updateMovie: async (id, movie) => {
    const response = await api.put(url(`/${segment(id)}`), movie);
    return response.data;
  },

  deleteMovie: async (id) => {
    await api.delete(url(`/${segment(id)}`));
  },
};

export default api;
