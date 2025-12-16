# Temporal Workflow Builder

A beautiful, modern React Flow-based workflow builder for creating and managing Temporal workflows visually.

![Temporal Workflow Builder](https://img.shields.io/badge/React-18+-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178c6?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## 🎨 Features

- **Premium Dark Mode UI** - Stunning glassmorphic design with smooth animations
- **Drag & Drop** - Intuitive workflow creation with drag-and-drop interface
- **Multiple Node Types** - Support for Activities, Decisions, Timers, Signals, and more
- **Save & Load** - Persist workflows to your Temporal backend
- **Execute Workflows** - Trigger workflow execution directly from the UI
- **Import/Export** - Share workflows as JSON files
- **Real-time Validation** - Instant feedback on workflow structure
- **Properties Panel** - Configure node settings with type-specific fields

## 📸 Screenshots

The application features a modern, professional interface with:
- Left sidebar: Draggable node palette
- Center canvas: React Flow workflow designer
- Right panel: Properties editor for selected nodes
- Top toolbar: Save, Import, Export, and Execute actions

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** and npm
- **Go Temporal backend** (optional for full functionality)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/temporal-workflow-ui.git
cd temporal-workflow-ui

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Environment Setup

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:8080
```

Update the URL to point to your Go Temporal backend.

## 🎯 Usage

### Creating a Workflow

1. **Drag nodes** from the left palette onto the canvas
2. **Connect nodes** by dragging from one node's handle to another
3. **Configure nodes** by clicking on them to open the properties panel
4. **Save workflow** using the toolbar Save button

### Node Types

| Node Type | Description | Color |
|-----------|-------------|-------|
| **Start** | Workflow entry point (required) | Purple gradient |
| **End** | Workflow completion (required) | Purple gradient |
| **Activity** | Execute a Temporal activity | Blue border |
| **Decision** | Conditional branching | Pink border |
| **Timer** | Delay or schedule execution | Amber border |
| **Signal** | Wait for external signals | Green border |

### Workflow Operations

- **Save** - Persist workflow to backend
- **Import** - Load workflow from JSON file
- **Export** - Download workflow as JSON
- **Execute** - Trigger workflow execution on Temporal

## 🏗️ Architecture

### Frontend Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **React Flow** - Workflow canvas
- **Zustand** - State management
- **Axios** - HTTP client
- **Vite** - Build tool
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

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

## 🔌 Backend Integration

Your Go Temporal backend should expose the following REST API endpoints:

```
POST   /api/workflows           # Save workflow definition
GET    /api/workflows/:id       # Load workflow by ID
GET    /api/workflows           # List all workflows
POST   /api/workflows/:id/execute  # Execute a workflow
GET    /api/workflows/:id/status   # Get workflow execution status
DELETE /api/workflows/:id       # Delete a workflow
```

### Workflow Definition Format

The UI sends workflow definitions in this JSON format:

```json
{
  "id": "workflow-123",
  "name": "Payment Processing",
  "nodes": [
    {
      "id": "start-1",
      "type": "start",
      "data": { "label": "Start", "type": "start" },
      "position": { "x": 100, "y": 100 }
    },
    {
      "id": "activity-1",
      "type": "activity",
      "data": {
        "label": "Process Payment",
        "type": "activity",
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

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Building for Production

```bash
# Create optimized production build
npm run build

# The build output will be in the 'dist' folder
# Deploy the contents of 'dist' to your hosting provider
```

## 📦 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# VITE_API_URL=https://your-backend.com
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📚 Documentation

- **[TUTORIAL.md](./TUTORIAL.md)** - Complete developer tutorial for building from scratch
- **[tutorial.html](./tutorial.html)** - Print-ready HTML tutorial (can be converted to PDF)
- **[TUTORIAL_README.md](./TUTORIAL_README.md)** - Guide for generating PDF documentation

## 🐛 Troubleshooting

### Common Issues

**Problem: Dev server won't start**
- Solution: Delete `node_modules` and `package-lock.json`, then run `npm install` again

**Problem: Nodes not dragging**
- Solution: Ensure you're dragging from the palette items, not the palette container

**Problem: API calls failing**
- Solution: Check that your `.env` file has the correct `VITE_API_URL` and your backend is running

**Problem: Build fails**
- Solution: Run `npm run lint` to check for TypeScript errors

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React Flow](https://reactflow.dev) - Excellent workflow canvas library
- [Zustand](https://github.com/pmndrs/zustand) - Simple state management
- [Temporal](https://temporal.io) - Durable workflow orchestration
- [Lucide](https://lucide.dev) - Beautiful icon library

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ for the Temporal community**
