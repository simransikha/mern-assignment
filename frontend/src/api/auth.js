
import api from './axios';
export const loginApi = (email, password) => api.post('/auth/login', { email, password });
export const signupApi = (email, password) => api.post('/auth/signup', { email, password });
