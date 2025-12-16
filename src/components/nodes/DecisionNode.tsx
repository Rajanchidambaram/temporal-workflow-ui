import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { GitBranch } from 'lucide-react';
import { NodeData } from '../../types/workflow';
import './CustomNode.css';

export const DecisionNode = memo(({ data, selected }: NodeProps<NodeData>) => {
    const config = data.config;

    return (
        <div className={`custom-node decision-node ${selected ? 'selected' : ''}`}>
            <Handle
                type="target"
                position={Position.Left}
                id="decision-input"
                className="node-handle"
            />

            <div className="node-header">
                <div className="node-icon">
                    <GitBranch size={18} />
                </div>
                <div className="node-title">Decision</div>
            </div>

            <div className="node-content">
                <div className="node-label">{data.label}</div>
                {config && 'condition' in config && config.condition && (
                    <div className="node-meta">{config.condition}</div>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Right}
                id="decision-true"
                className="node-handle"
                style={{ top: '40%' }}
            />
            <Handle
                type="source"
                position={Position.Right}
                id="decision-false"
                className="node-handle"
                style={{ top: '60%' }}
            />
        </div>
    );
});

DecisionNode.displayName = 'DecisionNode';
