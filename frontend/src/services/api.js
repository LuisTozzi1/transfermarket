import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export const getPlayers = (search = '') => {
  const params = search ? { search } : {};
  return api.get('/players', { params });
};

export const getPlayerById = (id) => api.get(`/players/${id}`);

export const createPlayer = (data) => api.post('/players', data);

export const updatePlayer = (id, data) => api.put(`/players/${id}`, data);

export const deletePlayer = (id) => api.delete(`/players/${id}`);

export default api;
