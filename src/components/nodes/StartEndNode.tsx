import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Play, Square } from 'lucide-react';
import { NodeData } from '../../types/workflow';
import './CustomNode.css';

export const StartEndNode = memo(({ data, selected }: NodeProps<NodeData>) => {
    const isStart = data.type === 'start';

    return (
        <div className={`custom-node start-end-node ${selected ? 'selected' : ''}`}>
            <div className="node-icon">
                {isStart ? <Play size={20} /> : <Square size={20} />}
            </div>
            <div className="node-label">{data.label}</div>

            {isStart && (
                <Handle
                    type="source"
                    position={Position.Right}
                    id="start-output"
                    className="node-handle"
                />
            )}

            {!isStart && (
                <Handle
                    type="target"
                    position={Position.Left}
                    id="end-input"
                    className="node-handle"
                />
            )}
        </div>
    );
});

StartEndNode.displayName = 'StartEndNode';
