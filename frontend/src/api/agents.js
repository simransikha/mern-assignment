import api from './axios';
export const createAgentApi = (payload) => api.post('/agents', payload);
export const listAgentsApi = () => api.get('/agents');
