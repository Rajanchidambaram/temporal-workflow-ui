export const API_CONFIG = {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
    timeout: 10000,
    endpoints: {
        workflows: '/api/workflows',
        execute: (id: string) => `/api/workflows/${id}/execute`,
        status: (id: string) => `/api/workflows/${id}/status`,
    },
};
