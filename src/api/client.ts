import axios from 'axios';
import { Config } from '../config/env';

export const client = axios.create({
    baseURL: Config.API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Response interceptor for error handling (placeholder)
client.interceptors.response.use(
    response => response,
    error => {
        // Handle global errors here
        return Promise.reject(error);
    }
);
