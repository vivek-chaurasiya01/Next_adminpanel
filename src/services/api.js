import axios from 'axios';

// Create an Axios instance with base URL
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api', // Backend URL from env
});

// Interceptor to automatically add JWT token if it exists
API.interceptors.request.use(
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

export default API;
