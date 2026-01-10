/**
 * API Client Module
 * 
 * This module exports all API endpoints for the frontend application.
 * Axios is configured globally in main.tsx with:
 * - Base URL: http://localhost:3001
 * - Default Content-Type: application/json
 * - Auth interceptor: Automatically adds Bearer token from localStorage
 * 
 * Usage: import { signin, signup } from '@/api'
 */

import axios from 'axios'

// ============================================================================
// API Endpoints
// ============================================================================


// exApi.interceptors.request.use((config) => {
//     const token = localStorage.getItem('auth_token');
//     if (token) {
//         config.headers = config.headers ?? {};
//         config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
// });


// export const signup = async (email, password, fullName, role) => {
//     const response = await exApi.post('/api/auth/signup', {
//         email,
//         password,
//         full_name: fullName,
//         role,
//     })
//     return response.data
// }

// export const signin = async (email, password) => {
//     const response = await exApi.post('/api/auth/signin', {
//         email,
//         password,
//     })
//     return response.data
// }

// export const signout = async () => {
//     const response = await exApi.post('/api/auth/signout')
//     return response.data
// }

// export const getCurrentUser = async (token) => {
//     const response = await exApi.get('/api/auth/me', {
//         headers: { Authorization: `Bearer ${token}` },
//     })
//     return response.data
// }

// export const healthCheck = async () => {
//     const response = await exApi.get('/api/health')
//     return response.data
// }

// // ============================================================================
// // Notes:
// // - All endpoints use axios default instance configured in main.tsx
// // - Auth token is automatically attached to all requests
// // - For requests requiring specific headers, pass them in the config object
// // ============================================================================
