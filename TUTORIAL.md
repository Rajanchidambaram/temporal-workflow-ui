# Building a Temporal Workflow Builder from Scratch
## A Complete Developer Tutorial

---

## Table of Contents

1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Project Setup](#project-setup)
4. [Architecture Overview](#architecture-overview)
5. [Design System](#design-system)
6. [Type Definitions](#type-definitions)
7. [State Management](#state-management)
8. [API Integration](#api-integration)
9. [Custom Node Components](#custom-node-components)
10. [Workflow Canvas](#workflow-canvas)
11. [UI Components](#ui-components)
12. [Testing & Verification](#testing--verification)
13. [Deployment](#deployment)
14. [Best Practices](#best-practices)

---

## Introduction

This tutorial walks you through building a production-ready workflow builder for Temporal using React Flow. You'll learn how to create a drag-and-drop interface with custom nodes, state management, API integration, and a premium dark mode UI.

**What You'll Build:**
- A visual workflow designer with drag-and-drop functionality
- Custom node types for different Temporal workflow components
- Properties panel for node configuration
- Integration with Temporal backend APIs
- Import/export functionality
- Real-time workflow validation

**Technologies Used:**
- React 18 + TypeScript
- React Flow (workflow canvas)
- Zustand (state management)
- Axios (HTTP client)
- Vite (build tool)
- CSS (custom design system)

---

## Prerequisites

Before starting, ensure you have:

- **Node.js 18+** and npm installed
- Basic knowledge of **React** and **TypeScript**
- Understanding of **REST APIs**
- Familiarity with **Temporal** concepts (workflows, activities)
- A code editor (VS Code recommended)

---

## Project Setup

### Step 1: Initialize Vite Project

First, create a new Vite project with React and TypeScript:

\`\`\`bash
# Create project directory
mkdir temporal-workflow-builder
cd temporal-workflow-builder

# Initialize Vite with React + TypeScript + SWC
npx -y create-vite@latest ./ --template react-swc-ts --no-interactive

# Install base dependencies
npm install
\`\`\`

**Why Vite?**
- Lightning-fast HMR (Hot Module Replacement)
- Optimized production builds
- Native ES modules support
- Better developer experience than CRA

### Step 2: Install Required Dependencies

Install the core libraries:

\`\`\`bash
npm install reactflow zustand axios lucide-react react-hot-toast
\`\`\`

**Dependency Breakdown:**
- **reactflow** - Professional workflow canvas library
- **zustand** - Lightweight state management (simpler than Redux)
- **axios** - Promise-based HTTP client
- **lucide-react** - Modern, customizable icon library
- **react-hot-toast** - Beautiful toast notifications

### Step 3: Project Structure

Create the following folder structure:

\`\`\`
src/
├── components/
│   ├── nodes/              # Custom node components
│   ├── NodePalette.tsx     # Draggable node library
│   ├── WorkflowCanvas.tsx  # Main canvas
│   ├── Toolbar.tsx         # Top action bar
│   └── PropertiesPanel.tsx # Node configuration
├── services/
│   ├── temporalApi.ts      # Backend API client
│   └── workflowSerializer.ts # Workflow conversion
├── store/
│   └── workflowStore.ts    # Zustand state
├── types/
│   └── workflow.ts         # TypeScript definitions
├── config/
│   └── api.ts              # API configuration
├── App.tsx                 # Main component
├── index.css               # Design system
└── main.tsx                # Entry point
\`\`\`

---

## Architecture Overview

### High-Level Architecture

\`\`\`
┌─────────────────────────────────────────────────────────┐
│                    User Interface                        │
├─────────────┬──────────────┬──────────────┬─────────────┤
│ NodePalette │WorkflowCanvas│PropertiesPanel│  Toolbar   │
└─────────────┴──────────────┴──────────────┴─────────────┘
                      │
                      ▼
            ┌──────────────────┐
            │  Zustand Store   │ ◄── State Management
            └──────────────────┘
                      │
                      ▼
            ┌──────────────────┐
            │ Workflow Serializer│ ◄── Data Transformation
            └──────────────────┘
                      │
                      ▼
            ┌──────────────────┐
            │  Temporal API    │ ◄── Backend Communication
            └──────────────────┘
                      │
                      ▼
            ┌──────────────────┐
            │ Go Temporal Backend│
            └──────────────────┘
\`\`\`

### Data Flow

1. **User Interaction** → Drag node from palette
2. **Canvas Update** → React Flow handles positioning
3. **State Update** → Zustand store updates nodes array
4. **Serialization** → Convert to Temporal format
5. **API Call** → Send to backend
6. **Backend Processing** → Temporal executes workflow

---

## Design System

### Step 1: Create CSS Variables

Create a comprehensive design system in \`src/index.css\`:

\`\`\`css
:root {
  /* Color Palette - Premium Dark Mode */
  --color-bg-primary: #0a0a0f;
  --color-bg-secondary: #13131a;
  --color-bg-tertiary: #1a1a24;
  --color-surface: rgba(30, 30, 45, 0.6);
  
  /* Accent Colors */
  --color-primary: #6366f1;
  --color-secondary: #8b5cf6;
  --color-accent: #ec4899;
  --color-success: #10b981;
  
  /* Spacing System */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  
  /* Typography */
  --font-family: 'Inter', sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
}
\`\`\`

**Design Principles:**
- **Dark Mode First** - Reduces eye strain, modern aesthetic
- **Glassmorphism** - Frosted glass effects with backdrop blur
- **Consistent Spacing** - 4px base unit (0.25rem)
- **Color Coding** - Different colors for different node types

### Step 2: Glassmorphic Components

\`\`\`css
.glass-card {
  background: var(--color-surface);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(148, 163, 184, 0.1);
  border-radius: 0.75rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
}
\`\`\`

**Key Techniques:**
- \`backdrop-filter: blur()\` - Creates frosted glass effect
- Semi-transparent backgrounds - Allows content to show through
- Subtle borders - Defines edges without harsh lines
- Layered shadows - Creates depth hierarchy

---

## Type Definitions

### Step 1: Define Core Types

Create \`src/types/workflow.ts\`:

\`\`\`typescript
export type NodeType = 'start' | 'end' | 'activity' | 
                       'decision' | 'timer' | 'signal';

export interface NodeData {
  label: string;
  type: NodeType;
  config?: ActivityConfig | DecisionConfig | 
           TimerConfig | SignalConfig;
}

export interface ActivityConfig {
  activityName: string;
  parameters?: Record<string, any>;
  timeout?: number;
  retryPolicy?: RetryPolicy;
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  description?: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
}
\`\`\`

**TypeScript Benefits:**
- **Type Safety** - Catch errors at compile time
- **IntelliSense** - Better autocomplete in IDE
- **Self-Documentation** - Types serve as documentation
- **Refactoring** - Easier to refactor with confidence

---

## State Management

### Step 1: Create Zustand Store

Create \`src/store/workflowStore.ts\`:

\`\`\`typescript
import { create } from 'zustand';
import { Node, Edge, Connection } from 'reactflow';

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;
  
  // Actions
  setNodes: (nodes: Node[]) => void;
  addNode: (node: Node) => void;
  updateNodeData: (nodeId: string, data: Partial<NodeData>) => void;
  deleteNode: (nodeId: string) => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  
  setNodes: (nodes) => set({ nodes }),
  
  addNode: (node) => set({ 
    nodes: [...get().nodes, node] 
  }),
  
  updateNodeData: (nodeId, data) => set({
    nodes: get().nodes.map((node) =>
      node.id === nodeId
        ? { ...node, data: { ...node.data, ...data } }
        : node
    ),
  }),
  
  deleteNode: (nodeId) => set({
    nodes: get().nodes.filter((node) => node.id !== nodeId),
    edges: get().edges.filter(
      (edge) => edge.source !== nodeId && edge.target !== nodeId
    ),
  }),
}));
\`\`\`

**Why Zustand?**
- **Minimal Boilerplate** - No providers or reducers needed
- **React Hooks** - Natural React integration
- **TypeScript Support** - Excellent type inference
- **DevTools** - Built-in Redux DevTools support
- **Small Bundle** - Only 1KB gzipped

### Step 2: Using the Store

\`\`\`typescript
// In any component
const { nodes, addNode } = useWorkflowStore();

// Add a new node
const handleAddNode = () => {
  addNode({
    id: 'node-1',
    type: 'activity',
    position: { x: 100, y: 100 },
    data: { label: 'New Activity', type: 'activity' }
  });
};
\`\`\`

---

## API Integration

### Step 1: API Configuration

Create \`src/config/api.ts\`:

\`\`\`typescript
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  timeout: 10000,
  endpoints: {
    workflows: '/api/workflows',
    execute: (id: string) => \`/api/workflows/\${id}/execute\`,
    status: (id: string) => \`/api/workflows/\${id}/status\`,
  },
};
\`\`\`

**Environment Variables:**
Create \`.env\`:
\`\`\`
VITE_API_URL=http://localhost:8080
\`\`\`

### Step 2: API Service Layer

Create \`src/services/temporalApi.ts\`:

\`\`\`typescript
import axios from 'axios';
import { API_CONFIG } from '../config/api';

const api = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: { 'Content-Type': 'application/json' },
});

export const temporalApi = {
  async saveWorkflow(workflow: WorkflowDefinition) {
    try {
      const response = await api.post(
        API_CONFIG.endpoints.workflows, 
        workflow
      );
      return { success: true, data: response.data };
    } catch (error: any) {
      return { 
        success: false, 
        error: error.message || 'Failed to save workflow' 
      };
    }
  },
  
  async executeWorkflow(id: string) {
    try {
      const response = await api.post(
        API_CONFIG.endpoints.execute(id)
      );
      return { success: true, data: response.data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};
\`\`\`

**Error Handling Pattern:**
- Try-catch blocks for all async operations
- Consistent return format: \`{ success, data?, error? }\`
- User-friendly error messages
- Logging for debugging

---

## Custom Node Components

### Step 1: Activity Node

Create \`src/components/nodes/ActivityNode.tsx\`:

\`\`\`typescript
import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Zap } from 'lucide-react';

export const ActivityNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={\`custom-node activity-node \${selected ? 'selected' : ''}\`}>
      <Handle
        type="target"
        position={Position.Left}
        id="activity-input"
      />
      
      <div className="node-header">
        <Zap size={18} />
        <span>Activity</span>
      </div>
      
      <div className="node-content">
        <div className="node-label">{data.label}</div>
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        id="activity-output"
      />
    </div>
  );
});
\`\`\`

**Key Concepts:**
- **memo()** - Prevents unnecessary re-renders
- **Handles** - Connection points (source/target)
- **Position** - Where handles appear (Left/Right/Top/Bottom)
- **Selected State** - Visual feedback for selection

### Step 2: Node Styling

Create \`src/components/nodes/CustomNode.css\`:

\`\`\`css
.custom-node {
  min-width: 180px;
  background: var(--color-surface);
  backdrop-filter: blur(12px);
  border: 2px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1rem;
  transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);
}

.custom-node:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.6);
}

.custom-node.selected {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}

.activity-node {
  border-color: var(--color-primary);
}
\`\`\`

**Animation Techniques:**
- **Smooth Transitions** - 250ms cubic-bezier easing
- **Hover Effects** - Subtle lift on hover
- **Selection Glow** - Box-shadow for selected state
- **Color Coding** - Different borders for node types

---

## Workflow Canvas

### Step 1: Canvas Component

Create \`src/components/WorkflowCanvas.tsx\`:

\`\`\`typescript
import { useCallback, useRef } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  NodeTypes 
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '../store/workflowStore';
import { ActivityNode } from './nodes/ActivityNode';

const nodeTypes: NodeTypes = {
  activity: ActivityNode,
  // ... other node types
};

export function WorkflowCanvas() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect } = 
    useWorkflowStore();

  const onDrop = useCallback((event: DragEvent) => {
    event.preventDefault();
    const type = event.dataTransfer.getData('application/reactflow');
    
    // Calculate position
    const position = {
      x: event.clientX - 100,
      y: event.clientY - 50,
    };
    
    // Create new node
    const newNode = {
      id: \`\${type}-\${Date.now()}\`,
      type,
      position,
      data: { label: type, type },
    };
    
    addNode(newNode);
  }, []);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onDrop={onDrop}
      nodeTypes={nodeTypes}
      fitView
    >
      <Background variant="dots" gap={16} size={1} />
      <Controls />
      <MiniMap />
    </ReactFlow>
  );
}
\`\`\`

**React Flow Features:**
- **Background** - Grid or dots pattern
- **Controls** - Zoom in/out, fit view
- **MiniMap** - Overview of entire workflow
- **fitView** - Auto-center on load

---

## UI Components

### Step 1: Node Palette

Create \`src/components/NodePalette.tsx\`:

\`\`\`typescript
export function NodePalette() {
  const onDragStart = (event: DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="node-palette glass-card">
      <h3>Components</h3>
      {nodeTypes.map((node) => (
        <div
          key={node.type}
          draggable
          onDragStart={(e) => onDragStart(e, node.type)}
          className="palette-item"
        >
          {node.icon}
          <span>{node.label}</span>
        </div>
      ))}
    </div>
  );
}
\`\`\`

**Drag-and-Drop API:**
- **draggable** - Makes element draggable
- **onDragStart** - Fires when drag begins
- **dataTransfer** - Carries data during drag
- **effectAllowed** - Visual cursor feedback

### Step 2: Properties Panel

Create \`src/components/PropertiesPanel.tsx\`:

\`\`\`typescript
export function PropertiesPanel() {
  const { selectedNode, updateNodeData } = useWorkflowStore();

  if (!selectedNode) {
    return <div>Select a node to edit</div>;
  }

  const handleLabelChange = (newLabel: string) => {
    updateNodeData(selectedNode.id, { label: newLabel });
  };

  return (
    <div className="properties-panel glass-card">
      <h3>Properties</h3>
      
      <div className="form-group">
        <label>Label</label>
        <input
          type="text"
          value={selectedNode.data.label}
          onChange={(e) => handleLabelChange(e.target.value)}
        />
      </div>
      
      {/* Type-specific fields */}
      {selectedNode.data.type === 'activity' && (
        <div className="form-group">
          <label>Activity Name</label>
          <input type="text" />
        </div>
      )}
    </div>
  );
}
\`\`\`

---

## Testing & Verification

### Step 1: Manual Testing Checklist

✅ **Drag-and-Drop**
- Drag each node type from palette
- Verify nodes appear at correct position
- Check smooth drag animations

✅ **Node Connections**
- Connect two nodes
- Verify edge appears
- Test connection validation

✅ **Properties Panel**
- Select a node
- Edit properties
- Verify changes reflect in node

✅ **Workflow Operations**
- Save workflow
- Export as JSON
- Import JSON file
- Execute workflow

### Step 2: Browser Testing

\`\`\`bash
# Start dev server
npm run dev

# Open browser to http://localhost:5173
# Test all features manually
\`\`\`

---

## Deployment

### Step 1: Build for Production

\`\`\`bash
# Create optimized build
npm run build

# Preview production build
npm run preview
\`\`\`

### Step 2: Deploy to Vercel

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# VITE_API_URL=https://your-backend.com
\`\`\`

### Step 3: Git & GitHub

\`\`\`bash
# Initialize Git
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin https://github.com/username/repo.git
git push -u origin main
\`\`\`

---

## Best Practices

### 1. Component Organization

✅ **Do:**
- One component per file
- Group related components in folders
- Use index.ts for clean imports

❌ **Don't:**
- Mix multiple components in one file
- Create deeply nested folder structures

### 2. State Management

✅ **Do:**
- Keep state as close to usage as possible
- Use Zustand for global state
- Memoize expensive computations

❌ **Don't:**
- Put everything in global state
- Forget to cleanup subscriptions

### 3. TypeScript

✅ **Do:**
- Define interfaces for all data structures
- Use strict mode
- Leverage type inference

❌ **Don't:**
- Use \`any\` type
- Disable strict checks

### 4. Performance

✅ **Do:**
- Use React.memo for expensive components
- Implement virtualization for large lists
- Lazy load heavy components

❌ **Don't:**
- Create new objects/arrays in render
- Forget dependency arrays in hooks

### 5. CSS

✅ **Do:**
- Use CSS variables for theming
- Follow BEM or similar naming convention
- Keep specificity low

❌ **Don't:**
- Use inline styles everywhere
- Create overly specific selectors

---

## Common Pitfalls & Solutions

### Problem 1: Nodes Not Dragging

**Cause:** Missing \`draggable\` attribute or \`onDragStart\` handler

**Solution:**
\`\`\`typescript
<div
  draggable
  onDragStart={(e) => onDragStart(e, nodeType)}
>
\`\`\`

### Problem 2: State Not Updating

**Cause:** Mutating state directly instead of creating new objects

**Solution:**
\`\`\`typescript
// ❌ Wrong
nodes.push(newNode);

// ✅ Correct
setNodes([...nodes, newNode]);
\`\`\`

### Problem 3: Handles Not Connecting

**Cause:** Missing \`id\` prop on Handle component

**Solution:**
\`\`\`typescript
<Handle
  type="source"
  position={Position.Right}
  id="unique-handle-id"  // ← Required!
/>
\`\`\`

---

## Next Steps

### Enhancements to Consider

1. **Undo/Redo** - Implement history management
2. **Auto-Layout** - Automatic node positioning algorithms
3. **Collaboration** - Real-time multi-user editing
4. **Templates** - Pre-built workflow patterns
5. **Validation** - Advanced workflow validation rules
6. **Testing** - Unit tests with Vitest
7. **Documentation** - Interactive component docs with Storybook

### Learning Resources

- [React Flow Documentation](https://reactflow.dev)
- [Zustand Guide](https://github.com/pmndrs/zustand)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Temporal Documentation](https://docs.temporal.io)

---

## Conclusion

You've now learned how to build a production-ready workflow builder from scratch! This tutorial covered:

✅ Project setup with Vite + React + TypeScript  
✅ Premium dark mode design system  
✅ Custom React Flow nodes  
✅ State management with Zustand  
✅ API integration patterns  
✅ Drag-and-drop functionality  
✅ TypeScript best practices  
✅ Deployment strategies  

**Key Takeaways:**
- Start with a solid architecture
- Use TypeScript for type safety
- Keep components small and focused
- Implement proper error handling
- Test thoroughly before deployment

Happy coding! 🚀
