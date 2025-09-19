import { PipelineUI } from './ui';
import { PipelineToolbar } from './toolbar';
import { SubmitButton } from './submit';
import './index.css';

function App() {
  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      backgroundColor: '#f8fafc'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '16px 24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
        flexShrink: 0
      }}>
        <h1 style={{
          margin: 0,
          fontSize: '24px',
          fontWeight: '500',
          color: '#4c1d95',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          VectorShift Assessment
        </h1>
      </div>

      {/* Top toolbar with node palette */}
      <div style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
        flexShrink: 0
      }}>
        <PipelineToolbar />
      </div>
      
      {/* Main content area */}
      <div style={{ 
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflow: 'hidden'
      }}>
        {/* Pipeline canvas - full width */}
        <div style={{ 
          flex: 1,
          position: 'relative',
          width: '100%'
        }}>
          <PipelineUI />
        </div>
        
        {/* Footer with submit button */}
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;