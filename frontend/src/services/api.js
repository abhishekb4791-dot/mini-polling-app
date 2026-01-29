import axios from 'axios';

const API_BASE = 'http://localhost:4000'; // Replace with your backend URL

export const getPolls = () => axios.get(`${API_BASE}/polls`);
export const getPollById = (id) => axios.get(`${API_BASE}/polls/${id}`);
export const createPoll = (data) => axios.post(`${API_BASE}/polls`, data);
export const votePoll = (id, option) => axios.post(`${API_BASE}/polls/${id}/vote`, { option });
export const getResults = (id) => axios.get(`${API_BASE}/polls/${id}/results`);
export const loginUser = (data) => axios.post(`${API_BASE}/login`, data);
