import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Zap } from 'lucide-react';
import { NodeData } from '../../types/workflow';
import './CustomNode.css';

export const ActivityNode = memo(({ data, selected }: NodeProps<NodeData>) => {
    const config = data.config;

    return (
        <div className={`custom-node activity-node ${selected ? 'selected' : ''}`}>
            <Handle
                type="target"
                position={Position.Left}
                id="activity-input"
                className="node-handle"
            />

            <div className="node-header">
                <div className="node-icon">
                    <Zap size={18} />
                </div>
                <div className="node-title">Activity</div>
            </div>

            <div className="node-content">
                <div className="node-label">{data.label}</div>
                {config && 'activityName' in config && config.activityName && (
                    <div className="node-meta">{config.activityName}</div>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Right}
                id="activity-output"
                className="node-handle"
            />
        </div>
    );
});

ActivityNode.displayName = 'ActivityNode';
