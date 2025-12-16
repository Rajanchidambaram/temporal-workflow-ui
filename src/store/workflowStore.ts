import { create } from 'zustand';
import { Node, Edge, Connection, addEdge, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange } from 'reactflow';
import { NodeData } from '../types/workflow';

interface WorkflowState {
    nodes: Node<NodeData>[];
    edges: Edge[];
    selectedNode: Node<NodeData> | null;
    workflowName: string;
    workflowDescription: string;

    // Actions
    setNodes: (nodes: Node<NodeData>[]) => void;
    setEdges: (edges: Edge[]) => void;
    onNodesChange: (changes: NodeChange[]) => void;
    onEdgesChange: (changes: EdgeChange[]) => void;
    onConnect: (connection: Connection) => void;
    addNode: (node: Node<NodeData>) => void;
    updateNodeData: (nodeId: string, data: Partial<NodeData>) => void;
    deleteNode: (nodeId: string) => void;
    setSelectedNode: (node: Node<NodeData> | null) => void;
    setWorkflowName: (name: string) => void;
    setWorkflowDescription: (description: string) => void;
    clearWorkflow: () => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
    nodes: [],
    edges: [],
    selectedNode: null,
    workflowName: 'Untitled Workflow',
    workflowDescription: '',

    setNodes: (nodes) => set({ nodes }),

    setEdges: (edges) => set({ edges }),

    onNodesChange: (changes) => {
        set({
            nodes: applyNodeChanges(changes, get().nodes),
        });
    },

    onEdgesChange: (changes) => {
        set({
            edges: applyEdgeChanges(changes, get().edges),
        });
    },

    onConnect: (connection) => {
        set({
            edges: addEdge(connection, get().edges),
        });
    },

    addNode: (node) => {
        set({
            nodes: [...get().nodes, node],
        });
    },

    updateNodeData: (nodeId, data) => {
        set({
            nodes: get().nodes.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, ...data } }
                    : node
            ),
        });
    },

    deleteNode: (nodeId) => {
        set({
            nodes: get().nodes.filter((node) => node.id !== nodeId),
            edges: get().edges.filter(
                (edge) => edge.source !== nodeId && edge.target !== nodeId
            ),
            selectedNode: get().selectedNode?.id === nodeId ? null : get().selectedNode,
        });
    },

    setSelectedNode: (node) => set({ selectedNode: node }),

    setWorkflowName: (name) => set({ workflowName: name }),

    setWorkflowDescription: (description) => set({ workflowDescription: description }),

    clearWorkflow: () => set({
        nodes: [],
        edges: [],
        selectedNode: null,
        workflowName: 'Untitled Workflow',
        workflowDescription: '',
    }),
}));
