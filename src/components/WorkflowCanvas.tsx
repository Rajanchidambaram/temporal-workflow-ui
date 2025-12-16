import { useCallback, useRef, DragEvent } from 'react';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    BackgroundVariant,
    Connection,
    NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '../store/workflowStore';
import { StartEndNode } from './nodes/StartEndNode';
import { ActivityNode } from './nodes/ActivityNode';
import { DecisionNode } from './nodes/DecisionNode';
import { TimerNode } from './nodes/TimerNode';
import { SignalNode } from './nodes/SignalNode';
import { NodeType, NodeData } from '../types/workflow';
import './WorkflowCanvas.css';

const nodeTypes: NodeTypes = {
    start: StartEndNode,
    end: StartEndNode,
    activity: ActivityNode,
    decision: DecisionNode,
    timer: TimerNode,
    signal: SignalNode,
};

export function WorkflowCanvas() {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        addNode,
        setSelectedNode,
    } = useWorkflowStore();

    const onDragOver = useCallback((event: DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: DragEvent) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow') as NodeType;
            const label = event.dataTransfer.getData('nodeLabel');

            if (!type || !reactFlowWrapper.current) {
                return;
            }

            const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
            const position = {
                x: event.clientX - reactFlowBounds.left - 100,
                y: event.clientY - reactFlowBounds.top - 50,
            };

            const newNode = {
                id: `${type}-${Date.now()}`,
                type,
                position,
                data: {
                    label,
                    type,
                } as NodeData,
            };

            addNode(newNode);
        },
        [addNode]
    );

    const handleNodeClick = useCallback(
        (_event: React.MouseEvent, node: any) => {
            setSelectedNode(node);
        },
        [setSelectedNode]
    );

    const handlePaneClick = useCallback(() => {
        setSelectedNode(null);
    }, [setSelectedNode]);

    const isValidConnection = useCallback((connection: Connection) => {
        // Prevent self-connections
        if (connection.source === connection.target) {
            return false;
        }
        return true;
    }, []);

    return (
        <div className="workflow-canvas" ref={reactFlowWrapper}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={handleNodeClick}
                onPaneClick={handlePaneClick}
                onDrop={onDrop}
                onDragOver={onDragOver}
                nodeTypes={nodeTypes}
                isValidConnection={isValidConnection}
                fitView
                attributionPosition="bottom-left"
            >
                <Background variant={BackgroundVariant.Dots} gap={16} size={1} />
                <Controls />
                <MiniMap
                    nodeColor={(node) => {
                        switch (node.type) {
                            case 'start':
                            case 'end':
                                return '#6366f1';
                            case 'activity':
                                return '#8b5cf6';
                            case 'decision':
                                return '#ec4899';
                            case 'timer':
                                return '#f59e0b';
                            case 'signal':
                                return '#10b981';
                            default:
                                return '#94a3b8';
                        }
                    }}
                    maskColor="rgba(10, 10, 15, 0.8)"
                />
            </ReactFlow>
        </div>
    );
}
