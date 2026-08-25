import axios from 'axios';

const rawApiUrl = import.meta.env.VITE_API_URL || '/api/';
const API_URL = rawApiUrl.endsWith('/') ? rawApiUrl : `${rawApiUrl}/`;

const api = axios.create({
  baseURL: API_URL,
});

export const fetchProjects = () => api.get('projects/');
export const fetchSkills = () => api.get('skills/');
export const fetchExperience = () => api.get('experience/');
export const fetchProfile = () => api.get('profile/');
export const sendContact = (data) => api.post('contact/', data);

export default api;
