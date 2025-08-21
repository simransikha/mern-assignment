import api from './axios';
export const getLeadsByAgentApi = (agentId) => api.get(`/leads/agent/${agentId}`);
export const getLeadsByBatchApi = (batchId) => api.get(`/leads/batch/${batchId}`);
