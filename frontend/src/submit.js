// submit.js

import { useStore } from './store';
import { useState, useEffect } from 'react';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const styleId = 'submit-button-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      const pipelineData = {
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type,
          position: node.position,
          data: node.data
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle,
          targetHandle: edge.targetHandle
        }))
      };

      // Connection to backend
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pipelineData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: response.statusText }));
        throw new Error(`HTTP ${response.status}: ${errorData.detail || response.statusText}`);
      }

      const result = await response.json();

      // alert message
      const alertMessage = `
Pipeline Analysis Results:

📊 Pipeline Statistics:
   • Nodes: ${result.num_nodes}
   • Connections: ${result.num_edges}

🔄 Graph Validation:
   • Valid DAG: ${result.is_dag ? '✅ Yes' : '❌ No'}
   
${result.is_dag ?
          '✨ Your pipeline is valid and ready to execute!' :
          '⚠️ Your pipeline contains cycles and cannot be executed.'
        }`;

      alert(alertMessage);

    } catch (error) {
      console.error('Error submitting pipeline:', error);
      
      // some more error handling for common issues
      let errorMessage = error.message;
      if (error.message.includes('fetch')) {
        errorMessage = 'Cannot connect to backend server. Make sure FastAPI is running on port 8000.';
      } else if (error.message.includes('CORS')) {
        errorMessage = 'CORS error. Check that your backend allows requests from localhost:3000.';
      }
      
      alert(`❌ Error submitting pipeline: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px',
      backgroundColor: '#f8fafc',
      borderTop: '1px solid #e2e8f0'
    }}>
      <button
        type="submit"
        onClick={handleSubmit}
        disabled={isLoading || nodes.length === 0}
        style={{
          backgroundColor: isLoading || nodes.length === 0 ? '#9ca3af' : '#8d5af4ff',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          padding: '12px 24px',
          fontSize: '14px',
          fontWeight: '600',
          cursor: isLoading || nodes.length === 0 ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          minWidth: '120px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px'
        }}
        onMouseEnter={(e) => {
          if (!isLoading && nodes.length > 0) {
            e.target.style.backgroundColor = '#8d5af4ff';
            e.target.style.transform = 'translateY(-1px)';
            e.target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
          }
        }}
        onMouseLeave={(e) => {
          if (!isLoading && nodes.length > 0) {
            e.target.style.backgroundColor = '#8d5af4dc';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
          }
        }}
      >
        {isLoading && (
          <div style={{
            width: '16px',
            height: '16px',
            border: '2px solid transparent',
            borderTop: '2px solid white',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
        )}
        {isLoading ? 'Analyzing...' : 'Submit Pipeline'}
      </button>

      {nodes.length === 0 && (
        <p style={{
          marginLeft: '16px',
          color: '#6b7280',
          fontSize: '12px',
          fontStyle: 'italic'
        }}>
          Add some nodes to get started
        </p>
      )}
    </div>
  );
};