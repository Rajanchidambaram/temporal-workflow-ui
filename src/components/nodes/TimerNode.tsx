import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Clock } from 'lucide-react';
import { NodeData } from '../../types/workflow';
import './CustomNode.css';

export const TimerNode = memo(({ data, selected }: NodeProps<NodeData>) => {
    const config = data.config;

    const getDurationText = () => {
        if (config && 'duration' in config && 'unit' in config) {
            return `${config.duration} ${config.unit}`;
        }
        return 'Not configured';
    };

    return (
        <div className={`custom-node timer-node ${selected ? 'selected' : ''}`}>
            <Handle
                type="target"
                position={Position.Left}
                id="timer-input"
                className="node-handle"
            />

            <div className="node-header">
                <div className="node-icon">
                    <Clock size={18} />
                </div>
                <div className="node-title">Timer</div>
            </div>

            <div className="node-content">
                <div className="node-label">{data.label}</div>
                <div className="node-meta">{getDurationText()}</div>
            </div>

            <Handle
                type="source"
                position={Position.Right}
                id="timer-output"
                className="node-handle"
            />
        </div>
    );
});

TimerNode.displayName = 'TimerNode';
