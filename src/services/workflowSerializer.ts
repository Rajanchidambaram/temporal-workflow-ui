import { Node, Edge } from 'reactflow';
import { WorkflowDefinition, NodeData } from '../types/workflow';

/**
 * Converts React Flow graph to Temporal workflow definition
 */
export function serializeWorkflow(
    nodes: Node<NodeData>[],
    edges: Edge[],
    name: string,
    description: string,
    id?: string
): WorkflowDefinition {
    return {
        id: id || `workflow-${Date.now()}`,
        name,
        description,
        nodes: nodes.map((node) => ({
            id: node.id,
            type: node.data.type,
            data: node.data,
            position: node.position,
        })),
        edges: edges.map((edge) => ({
            id: edge.id,
            source: edge.source,
            target: edge.target,
            sourceHandle: edge.sourceHandle,
            targetHandle: edge.targetHandle,
            label: edge.label as string | undefined,
        })),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}

/**
 * Converts Temporal workflow definition to React Flow graph
 */
export function deserializeWorkflow(workflow: WorkflowDefinition): {
    nodes: Node<NodeData>[];
    edges: Edge[];
    name: string;
    description: string;
} {
    const nodes: Node<NodeData>[] = workflow.nodes.map((node) => ({
        id: node.id,
        type: node.type,
        data: node.data,
        position: node.position,
    }));

    const edges: Edge[] = workflow.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        sourceHandle: edge.sourceHandle,
        targetHandle: edge.targetHandle,
        label: edge.label,
    }));

    return {
        nodes,
        edges,
        name: workflow.name,
        description: workflow.description || '',
    };
}

/**
 * Validates workflow structure
 */
export function validateWorkflow(nodes: Node<NodeData>[], edges: Edge[]): {
    valid: boolean;
    errors: string[];
} {
    const errors: string[] = [];

    // Check for start node
    const startNodes = nodes.filter((n) => n.data.type === 'start');
    if (startNodes.length === 0) {
        errors.push('Workflow must have a start node');
    } else if (startNodes.length > 1) {
        errors.push('Workflow can only have one start node');
    }

    // Check for end node
    const endNodes = nodes.filter((n) => n.data.type === 'end');
    if (endNodes.length === 0) {
        errors.push('Workflow must have an end node');
    }

    // Check for disconnected nodes
    const connectedNodeIds = new Set<string>();
    edges.forEach((edge) => {
        connectedNodeIds.add(edge.source);
        connectedNodeIds.add(edge.target);
    });

    const disconnectedNodes = nodes.filter(
        (node) => !connectedNodeIds.has(node.id) && nodes.length > 1
    );
    if (disconnectedNodes.length > 0) {
        errors.push(`Disconnected nodes found: ${disconnectedNodes.map((n) => n.data.label).join(', ')}`);
    }

    return {
        valid: errors.length === 0,
        errors,
    };
}

/**
 * Export workflow as JSON
 */
export function exportWorkflowJSON(workflow: WorkflowDefinition): string {
    return JSON.stringify(workflow, null, 2);
}

/**
 * Import workflow from JSON
 */
export function importWorkflowJSON(json: string): WorkflowDefinition | null {
    try {
        const workflow = JSON.parse(json);
        // Basic validation
        if (!workflow.id || !workflow.name || !workflow.nodes || !workflow.edges) {
            throw new Error('Invalid workflow format');
        }
        return workflow;
    } catch (error) {
        console.error('Failed to import workflow:', error);
        return null;
    }
}
