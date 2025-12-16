import { Save, FolderOpen, Play, Download, Upload, Undo2, Redo2 } from 'lucide-react';
import { useWorkflowStore } from '../store/workflowStore';
import { temporalApi } from '../services/temporalApi';
import { serializeWorkflow, validateWorkflow, exportWorkflowJSON, importWorkflowJSON, deserializeWorkflow } from '../services/workflowSerializer';
import toast from 'react-hot-toast';
import './Toolbar.css';

export function Toolbar() {
    const { nodes, edges, workflowName, setWorkflowName, setNodes, setEdges, setWorkflowDescription } = useWorkflowStore();

    const handleSave = async () => {
        const validation = validateWorkflow(nodes, edges);
        if (!validation.valid) {
            toast.error(`Validation failed: ${validation.errors.join(', ')}`);
            return;
        }

        const workflow = serializeWorkflow(nodes, edges, workflowName, '');
        const result = await temporalApi.saveWorkflow(workflow);

        if (result.success) {
            toast.success('Workflow saved successfully!');
        } else {
            toast.error(result.error || 'Failed to save workflow');
        }
    };

    const handleExecute = async () => {
        const validation = validateWorkflow(nodes, edges);
        if (!validation.valid) {
            toast.error(`Cannot execute: ${validation.errors.join(', ')}`);
            return;
        }

        // First save the workflow
        const workflow = serializeWorkflow(nodes, edges, workflowName, '');
        const saveResult = await temporalApi.saveWorkflow(workflow);

        if (!saveResult.success || !saveResult.data) {
            toast.error('Failed to save workflow before execution');
            return;
        }

        // Then execute it
        const executeResult = await temporalApi.executeWorkflow(saveResult.data.id);

        if (executeResult.success) {
            toast.success(`Workflow execution started: ${executeResult.data?.executionId}`);
        } else {
            toast.error(executeResult.error || 'Failed to execute workflow');
        }
    };

    const handleExport = () => {
        const workflow = serializeWorkflow(nodes, edges, workflowName, '');
        const json = exportWorkflowJSON(workflow);

        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${workflowName.replace(/\s+/g, '-').toLowerCase()}.json`;
        a.click();
        URL.revokeObjectURL(url);

        toast.success('Workflow exported!');
    };

    const handleImport = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';

        input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                const json = event.target?.result as string;
                const workflow = importWorkflowJSON(json);

                if (workflow) {
                    const { nodes: importedNodes, edges: importedEdges, name, description } = deserializeWorkflow(workflow);
                    setNodes(importedNodes);
                    setEdges(importedEdges);
                    setWorkflowName(name);
                    setWorkflowDescription(description);
                    toast.success('Workflow imported!');
                } else {
                    toast.error('Invalid workflow file');
                }
            };
            reader.readAsText(file);
        };

        input.click();
    };

    return (
        <div className="toolbar glass-card">
            <div className="toolbar-section">
                <input
                    type="text"
                    className="workflow-name-input"
                    value={workflowName}
                    onChange={(e) => setWorkflowName(e.target.value)}
                    placeholder="Workflow name"
                />
            </div>

            <div className="toolbar-section toolbar-actions">
                <button className="btn btn-secondary" onClick={handleSave} title="Save Workflow">
                    <Save size={18} />
                    <span>Save</span>
                </button>

                <button className="btn btn-secondary" onClick={handleImport} title="Import Workflow">
                    <Upload size={18} />
                    <span>Import</span>
                </button>

                <button className="btn btn-secondary" onClick={handleExport} title="Export Workflow">
                    <Download size={18} />
                    <span>Export</span>
                </button>

                <div className="toolbar-divider" />

                <button className="btn btn-primary" onClick={handleExecute} title="Execute Workflow">
                    <Play size={18} />
                    <span>Execute</span>
                </button>
            </div>
        </div>
    );
}
