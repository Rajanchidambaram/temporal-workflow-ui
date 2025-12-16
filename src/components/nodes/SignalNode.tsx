import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Radio } from 'lucide-react';
import { NodeData } from '../../types/workflow';
import './CustomNode.css';

export const SignalNode = memo(({ data, selected }: NodeProps<NodeData>) => {
    const config = data.config;

    return (
        <div className={`custom-node signal-node ${selected ? 'selected' : ''}`}>
            <Handle
                type="target"
                position={Position.Left}
                id="signal-input"
                className="node-handle"
            />

            <div className="node-header">
                <div className="node-icon">
                    <Radio size={18} />
                </div>
                <div className="node-title">Signal</div>
            </div>

            <div className="node-content">
                <div className="node-label">{data.label}</div>
                {config && 'signalName' in config && config.signalName && (
                    <div className="node-meta">{config.signalName}</div>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Right}
                id="signal-output"
                className="node-handle"
            />
        </div>
    );
});

SignalNode.displayName = 'SignalNode';
