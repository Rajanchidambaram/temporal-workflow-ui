import axios from 'axios';
import { API_CONFIG } from '../config/api';
import {
    WorkflowDefinition,
    WorkflowListResponse,
    WorkflowExecutionResponse,
    WorkflowStatusResponse,
    ApiResponse,
} from '../types/workflow';

const api = axios.create({
    baseURL: API_CONFIG.baseURL,
    timeout: API_CONFIG.timeout,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

export const temporalApi = {
    // Save workflow
    async saveWorkflow(workflow: WorkflowDefinition): Promise<ApiResponse<WorkflowDefinition>> {
        try {
            const response = await api.post<WorkflowDefinition>(API_CONFIG.endpoints.workflows, workflow);
            return { success: true, data: response.data };
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to save workflow' };
        }
    },

    // Load workflow by ID
    async loadWorkflow(id: string): Promise<ApiResponse<WorkflowDefinition>> {
        try {
            const response = await api.get<WorkflowDefinition>(`${API_CONFIG.endpoints.workflows}/${id}`);
            return { success: true, data: response.data };
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to load workflow' };
        }
    },

    // List all workflows
    async listWorkflows(): Promise<ApiResponse<WorkflowListResponse>> {
        try {
            const response = await api.get<WorkflowListResponse>(API_CONFIG.endpoints.workflows);
            return { success: true, data: response.data };
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to list workflows' };
        }
    },

    // Execute workflow
    async executeWorkflow(id: string): Promise<ApiResponse<WorkflowExecutionResponse>> {
        try {
            const response = await api.post<WorkflowExecutionResponse>(API_CONFIG.endpoints.execute(id));
            return { success: true, data: response.data };
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to execute workflow' };
        }
    },

    // Get workflow execution status
    async getWorkflowStatus(id: string): Promise<ApiResponse<WorkflowStatusResponse>> {
        try {
            const response = await api.get<WorkflowStatusResponse>(API_CONFIG.endpoints.status(id));
            return { success: true, data: response.data };
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to get workflow status' };
        }
    },

    // Delete workflow
    async deleteWorkflow(id: string): Promise<ApiResponse<void>> {
        try {
            await api.delete(`${API_CONFIG.endpoints.workflows}/${id}`);
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to delete workflow' };
        }
    },
};
