import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useWorkflowStore } from '../store/workflowStore';
import { ActivityConfig, DecisionConfig, TimerConfig, SignalConfig } from '../types/workflow';
import './PropertiesPanel.css';

export function PropertiesPanel() {
    const { selectedNode, updateNodeData, deleteNode, setSelectedNode } = useWorkflowStore();
    const [label, setLabel] = useState('');
    const [config, setConfig] = useState<any>({});

    useEffect(() => {
        if (selectedNode) {
            setLabel(selectedNode.data.label);
            setConfig(selectedNode.data.config || {});
        }
    }, [selectedNode]);

    if (!selectedNode) {
        return (
            <div className="properties-panel glass-card">
                <div className="properties-empty">
                    <p className="text-muted">Select a node to edit properties</p>
                </div>
            </div>
        );
    }

    const handleLabelChange = (newLabel: string) => {
        setLabel(newLabel);
        updateNodeData(selectedNode.id, { label: newLabel });
    };

    const handleConfigChange = (key: string, value: any) => {
        const newConfig = { ...config, [key]: value };
        setConfig(newConfig);
        updateNodeData(selectedNode.id, { config: newConfig });
    };

    const handleDelete = () => {
        deleteNode(selectedNode.id);
        setSelectedNode(null);
    };

    const renderConfigFields = () => {
        switch (selectedNode.data.type) {
            case 'activity':
                return (
                    <>
                        <div className="form-group">
                            <label className="label">Activity Name</label>
                            <input
                                type="text"
                                className="input"
                                value={(config as ActivityConfig).activityName || ''}
                                onChange={(e) => handleConfigChange('activityName', e.target.value)}
                                placeholder="e.g., ProcessPayment"
                            />
                        </div>
                        <div className="form-group">
                            <label className="label">Timeout (seconds)</label>
                            <input
                                type="number"
                                className="input"
                                value={(config as ActivityConfig).timeout || ''}
                                onChange={(e) => handleConfigChange('timeout', parseInt(e.target.value))}
                                placeholder="30"
                            />
                        </div>
                    </>
                );

            case 'decision':
                return (
                    <div className="form-group">
                        <label className="label">Condition</label>
                        <input
                            type="text"
                            className="input"
                            value={(config as DecisionConfig).condition || ''}
                            onChange={(e) => handleConfigChange('condition', e.target.value)}
                            placeholder="e.g., amount > 1000"
                        />
                    </div>
                );

            case 'timer':
                return (
                    <>
                        <div className="form-group">
                            <label className="label">Duration</label>
                            <input
                                type="number"
                                className="input"
                                value={(config as TimerConfig).duration || ''}
                                onChange={(e) => handleConfigChange('duration', parseInt(e.target.value))}
                                placeholder="5"
                            />
                        </div>
                        <div className="form-group">
                            <label className="label">Unit</label>
                            <select
                                className="input"
                                value={(config as TimerConfig).unit || 'seconds'}
                                onChange={(e) => handleConfigChange('unit', e.target.value)}
                            >
                                <option value="seconds">Seconds</option>
                                <option value="minutes">Minutes</option>
                                <option value="hours">Hours</option>
                                <option value="days">Days</option>
                            </select>
                        </div>
                    </>
                );

            case 'signal':
                return (
                    <div className="form-group">
                        <label className="label">Signal Name</label>
                        <input
                            type="text"
                            className="input"
                            value={(config as SignalConfig).signalName || ''}
                            onChange={(e) => handleConfigChange('signalName', e.target.value)}
                            placeholder="e.g., ApprovalSignal"
                        />
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="properties-panel glass-card">
            <div className="properties-header">
                <h3 className="properties-title">Properties</h3>
                <button className="btn-icon" onClick={() => setSelectedNode(null)} title="Close">
                    <X size={18} />
                </button>
            </div>

            <div className="properties-content">
                <div className="form-group">
                    <label className="label">Node Type</label>
                    <div className="node-type-badge">{selectedNode.data.type}</div>
                </div>

                <div className="form-group">
                    <label className="label">Label</label>
                    <input
                        type="text"
                        className="input"
                        value={label}
                        onChange={(e) => handleLabelChange(e.target.value)}
                        placeholder="Node label"
                    />
                </div>

                {renderConfigFields()}

                <div className="properties-actions">
                    <button className="btn btn-secondary" onClick={handleDelete}>
                        Delete Node
                    </button>
                </div>
            </div>
        </div>
    );
}
