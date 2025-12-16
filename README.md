# Temporal Workflow Builder

A beautiful, modern React Flow-based workflow builder for creating and managing Temporal workflows visually.

## Features

- 🎨 **Premium Dark Mode UI** - Stunning glassmorphic design with smooth animations
- 🔄 **Drag & Drop** - Intuitive workflow creation with drag-and-drop interface
- 🧩 **Multiple Node Types** - Support for Activities, Decisions, Timers, Signals, and more
- 💾 **Save & Load** - Persist workflows to your Temporal backend
- ▶️ **Execute Workflows** - Trigger workflow execution directly from the UI
- 📤 **Import/Export** - Share workflows as JSON files
- ⚡ **Real-time Validation** - Instant feedback on workflow structure

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Go Temporal backend running (see Backend Setup below)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Backend Setup

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:8080
```

Your Go Temporal backend should expose the following REST API endpoints:

- `POST /api/workflows` - Save workflow definition
- `GET /api/workflows/:id` - Load workflow by ID
- `GET /api/workflows` - List all workflows
- `POST /api/workflows/:id/execute` - Execute a workflow
- `GET /api/workflows/:id/status` - Get workflow execution status
- `DELETE /api/workflows/:id` - Delete a workflow

## Usage

### Creating a Workflow

1. **Drag nodes** from the left palette onto the canvas
2. **Connect nodes** by dragging from one node's handle to another
3. **Configure nodes** by clicking on them to open the properties panel
4. **Save workflow** using the toolbar Save button

### Node Types

- **Start** - Workflow entry point (required)
- **End** - Workflow completion (required)
- **Activity** - Execute a Temporal activity
- **Decision** - Conditional branching based on expressions
- **Timer** - Delay or schedule execution
- **Signal** - Wait for external signals

### Workflow Validation

The builder automatically validates:
- Presence of start and end nodes
- No disconnected nodes
- Valid connections

### Executing Workflows

1. Create and save your workflow
2. Click the **Execute** button in the toolbar
3. The workflow will be sent to your Temporal backend for execution
4. Check the toast notifications for execution status

## Architecture

### Frontend Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **React Flow** - Workflow canvas
- **Zustand** - State management
- **Axios** - HTTP client
- **Vite** - Build tool

### Project Structure

```
src/
├── components/          # React components
│   ├── nodes/          # Custom node components
│   ├── NodePalette.tsx # Draggable node palette
│   ├── WorkflowCanvas.tsx # Main canvas
│   ├── Toolbar.tsx     # Top toolbar
│   └── PropertiesPanel.tsx # Node properties editor
├── services/           # API and business logic
│   ├── temporalApi.ts  # Backend API client
│   └── workflowSerializer.ts # Workflow conversion
├── store/              # State management
│   └── workflowStore.ts # Zustand store
├── types/              # TypeScript definitions
│   └── workflow.ts     # Workflow types
└── config/             # Configuration
    └── api.ts          # API configuration
```

## Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Type Checking

```bash
npm run type-check
```

## Integration with Temporal

This UI generates workflow definitions that can be consumed by your Go Temporal backend. The workflow structure includes:

- Node definitions with types and configurations
- Edge connections representing workflow flow
- Metadata (name, description, timestamps)

Example workflow definition:

```json
{
  "id": "workflow-123",
  "name": "Payment Processing",
  "nodes": [
    {
      "id": "start-1",
      "type": "start",
      "data": { "label": "Start" },
      "position": { "x": 100, "y": 100 }
    },
    {
      "id": "activity-1",
      "type": "activity",
      "data": {
        "label": "Process Payment",
        "config": {
          "activityName": "ProcessPaymentActivity",
          "timeout": 30
        }
      },
      "position": { "x": 300, "y": 100 }
    }
  ],
  "edges": [
    {
      "id": "e1",
      "source": "start-1",
      "target": "activity-1"
    }
  ]
}
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
