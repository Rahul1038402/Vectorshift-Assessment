// textNode.js

import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 250, height: 120 });

  const updateNodeField = useStore(state => state.updateNodeField);

  // Extract variables from text
  useEffect(() => {
    const variableRegex = /\{\{(\s*\w+\s*)\}\}/g;
    const foundVariables = [];
    let match;

    while ((match = variableRegex.exec(currText)) !== null) {
      const variableName = match[1].trim();
      if (variableName && !foundVariables.includes(variableName)) {
        foundVariables.push(variableName);
      }
    }

    setVariables(foundVariables);
  }, [currText]);

  // Auto-resize based on content (part 3 of assessment)
  useEffect(() => {
    const lines = currText.split('\n').length;
    const textLength = currText.length;

    const newWidth = Math.max(250, Math.min(400, 250 + textLength * 2));
    const newHeight = Math.max(120, 80 + lines * 20 + variables.length * 10);

    setDimensions({ width: newWidth, height: newHeight });
  }, [currText, variables.length]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setCurrText(newText);
    updateNodeField(id, 'text', newText);
  };

  // Render variable handles
  const renderVariableHandles = () => {
    return variables.map((variable, index) => (
      <Handle
        key={`var-${variable}`}
        type="target"
        position={Position.Left}
        id={`${id}-${variable}`}
        style={{
          top: `${30 + (index * 25)}px`,
          backgroundColor: '#ff6b6b',
          width: '12px',
          height: '12px'
        }}
      />
    ));
  };

  // Calculate textarea height based on container dimensions
  const textareaHeight = Math.max(60, dimensions.height - 120);

  const nodeStyle = {
    width: dimensions.width,
    minHeight: dimensions.height,
    border: '2px solid #8d5af4ff',
    borderRadius: '12px',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    padding: '16px',
    position: 'relative'
  };

  return (
    <div style={nodeStyle}>
      {/* Header */}
      <div style={{
        fontWeight: 'bold',
        fontSize: '14px',
        color: '#374151',
        marginBottom: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        backgroundColor: "#8d5af437",
        padding: "4px",
        borderRadius: "8px"
      }}>
        <span>📝</span>
        <span>Text</span>
      </div>

      {/* Variable indicators */}
      {variables.length > 0 && (
        <div style={{
          fontSize: '10px',
          color: '#666',
          marginBottom: '8px'
        }}>
          Variables: {variables.join(', ')}
        </div>
      )}

      {/* Text input */}
      <div style={{ marginBottom: '8px' }}>
        <label style={{
          display: 'block',
          fontSize: '12px',
          color: '#6b7280',
          marginBottom: '4px'
        }}>
          Text:
        </label>
        <textarea
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text with {{variables}}"
          style={{
            width: '100%',
            height: `${textareaHeight}px`,
            minHeight: '60px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            padding: '8px',
            fontSize: '12px',
            resize: 'vertical',
            fontFamily: 'monospace',
            boxSizing: 'border-box'
          }}
        />
      </div>

      {/* Variable handles */}
      {renderVariableHandles()}

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          backgroundColor: '#ffa726',
          width: '12px',
          height: '12px'
        }}
      />
    </div>
  );
};