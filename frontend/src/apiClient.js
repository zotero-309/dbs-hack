import axios from 'axios';

// Create a custom Axios instance
const apiClient = axios.create({
    baseURL: 'http://localhost:3002',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add the request interceptor to the custom instance
apiClient.interceptors.request.use((config) => { // Change axios.interceptors to apiClient.interceptors
    const token = localStorage.getItem('auth_token');
    if (token) {
        // Ensure headers object exists before setting the Authorization header
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    // Handle request errors here
    return Promise.reject(error);
});

// Export the configured instance for use throughout your application
export { apiClient };
