import { Toaster } from 'react-hot-toast';
import { Toolbar } from './components/Toolbar';
import { NodePalette } from './components/NodePalette';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { PropertiesPanel } from './components/PropertiesPanel';
import './App.css';

function App() {
  return (
    <div className="app">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--color-surface)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            backdropFilter: 'blur(12px)',
          },
          success: {
            iconTheme: {
              primary: 'var(--color-success)',
              secondary: 'white',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--color-error)',
              secondary: 'white',
            },
          },
        }}
      />

      <Toolbar />

      <div className="app-content">
        <NodePalette />
        <WorkflowCanvas />
        <PropertiesPanel />
      </div>
    </div>
  );
}

export default App;
