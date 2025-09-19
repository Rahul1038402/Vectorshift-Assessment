// BaseNode.js - Abstract base component for all nodes (except textNode)
import { Handle, Position } from 'reactflow';
import { useState } from 'react';

export const BaseNode = ({ 
  id, 
  data = {}, 
  nodeConfig,
  children,
  className = ""
}) => {
  const [dimensions] = useState({
    width: nodeConfig.width || 200,
    height: nodeConfig.height || 80
  });

  // Handle field updates
  const updateField = (fieldName, value) => {
    if (data?.onFieldUpdate) {
      data.onFieldUpdate(id, fieldName, value);
    }
  };

  // Render handles based on configuration
  const renderHandles = () => {
    const handles = [];

    // Input handles (left side)
    if (nodeConfig.inputs) {
      nodeConfig.inputs.forEach((input, index) => {
        const topPosition =
          nodeConfig.inputs.length > 1
            ? `${((index + 1) * 100) / (nodeConfig.inputs.length + 1)}%`
            : "50%";

        handles.push(
          <Handle
            key={`input-${input.id}`}
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            style={{ top: topPosition }}
            className={input.className || ""}
          />
        );
      });
    }

    // Output handles (right side)
    if (nodeConfig.outputs) {
      nodeConfig.outputs.forEach((output, index) => {
        const topPosition =
          nodeConfig.outputs.length > 1
            ? `${((index + 1) * 100) / (nodeConfig.outputs.length + 1)}%`
            : "50%";

        handles.push(
          <Handle
            key={`output-${output.id}`}
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            style={{ top: topPosition }}
            className={output.className || ""}
          />
        );
      });
    }

    return handles;
  };

  // Render form fields based on configuration
  const renderFields = () => {
    if (!nodeConfig.fields) return null;

    return nodeConfig.fields.map((field) => {
      const value = data[field.name] ?? field.defaultValue ?? "";

      switch (field.type) {
        case "text":
          return (
            <div key={field.name} className="node-field">
              {field.label && <label className="field-label">{field.label}:</label>}
              <input
                type="text"
                value={value}
                onChange={(e) => updateField(field.name, e.target.value)}
                placeholder={field.placeholder}
                className="field-input"
                style={field.style}
              />
            </div>
          );

        case "textarea":
          return (
            <div key={field.name} className="node-field">
              {field.label && <label className="field-label">{field.label}:</label>}
              <textarea
                value={value}
                onChange={(e) => updateField(field.name, e.target.value)}
                placeholder={field.placeholder}
                className="field-textarea"
                style={{
                  ...field.style,
                  minHeight: "60px",
                  resize: "both",
                }}
              />
            </div>
          );

        case "select":
          return (
            <div key={field.name} className="node-field">
              {field.label && <label className="field-label">{field.label}:</label>}
              <select
                value={value}
                onChange={(e) => updateField(field.name, e.target.value)}
                className="field-select"
                style={field.style}
              >
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          );

        case "number":
          return (
            <div key={field.name} className="node-field">
              {field.label && <label className="field-label">{field.label}:</label>}
              <input
                type="number"
                value={value}
                onChange={(e) => updateField(field.name, e.target.value)}
                min={field.min}
                max={field.max}
                step={field.step}
                className="field-input"
                style={field.style}
              />
            </div>
          );

        default:
          return null;
      }
    });
  };

  const nodeStyle = {
    width: dimensions.width,
    minHeight: dimensions.height,
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    padding: "16px",
    position: "relative",
    ...nodeConfig.style,
  };

  return (
    <div className={`base-node ${className}`} style={nodeStyle}>
      {/* Node header */}
      <div
        className="node-header"
        style={{
          fontWeight: "bold",
          fontSize: "14px",
          color: "#374151",
          marginBottom: "8px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor:"#8d5af437",
          padding:"4px",
          borderRadius:"8px"
        }}
      >
        {nodeConfig.icon && <span className="node-icon">{nodeConfig.icon}</span>}
        <span>{nodeConfig.title}</span>
      </div>

      {/* Node description */}
      {nodeConfig.description && (
        <div
          className="node-description"
          style={{
            fontSize: "12px",
            color: "#6b7280",
            marginBottom: "12px",
          }}
        >
          {nodeConfig.description}
        </div>
      )}

      {/* Form fields */}
      <div className="node-fields">{renderFields()}</div>

      {/* Custom children */}
      {children}

      {/* Handles */}
      {renderHandles()}
    </div>
  );
};

// Helper function to create node configurations
export const createNodeConfig = ({
  title,
  description,
  icon,
  width = 200,
  height = 80,
  inputs = [],
  outputs = [],
  fields = [],
  style = {},
}) => ({
  title,
  description,
  icon,
  width,
  height,
  inputs,
  outputs,
  fields,
  style,
});
