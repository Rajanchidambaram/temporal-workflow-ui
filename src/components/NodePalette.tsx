import { useCallback, DragEvent } from 'react';
import { Zap, GitBranch, Clock, Radio, Play, Square } from 'lucide-react';
import { NodeType } from '../types/workflow';
import './NodePalette.css';

interface NodePaletteItem {
    type: NodeType;
    label: string;
    icon: React.ReactNode;
    description: string;
}

const nodeTypes: NodePaletteItem[] = [
    {
        type: 'start',
        label: 'Start',
        icon: <Play size={20} />,
        description: 'Workflow entry point',
    },
    {
        type: 'activity',
        label: 'Activity',
        icon: <Zap size={20} />,
        description: 'Execute a Temporal activity',
    },
    {
        type: 'decision',
        label: 'Decision',
        icon: <GitBranch size={20} />,
        description: 'Conditional branching',
    },
    {
        type: 'timer',
        label: 'Timer',
        icon: <Clock size={20} />,
        description: 'Delay or schedule',
    },
    {
        type: 'signal',
        label: 'Signal',
        icon: <Radio size={20} />,
        description: 'Wait for external signal',
    },
    {
        type: 'end',
        label: 'End',
        icon: <Square size={20} />,
        description: 'Workflow completion',
    },
];

export function NodePalette() {
    const onDragStart = useCallback((event: DragEvent, nodeType: NodeType, label: string) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.setData('nodeLabel', label);
        event.dataTransfer.effectAllowed = 'move';
    }, []);

    return (
        <div className="node-palette glass-card">
            <div className="palette-header">
                <h3 className="palette-title">Components</h3>
                <p className="palette-subtitle">Drag to canvas</p>
            </div>

            <div className="palette-items">
                {nodeTypes.map((node) => (
                    <div
                        key={node.type}
                        className="palette-item"
                        draggable
                        onDragStart={(e) => onDragStart(e, node.type, node.label)}
                    >
                        <div className="palette-item-icon">{node.icon}</div>
                        <div className="palette-item-content">
                            <div className="palette-item-label">{node.label}</div>
                            <div className="palette-item-description">{node.description}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
