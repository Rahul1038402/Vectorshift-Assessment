// toolbar.js

import { DraggableNode } from './draggableNode';
import { useState } from 'react';

export const PipelineToolbar = () => {
  const [activeTab, setActiveTab] = useState(0);

  const nodeCategories = [
    {
      title: 'Input/Output',
      nodes: [
        { type: 'customInput', label: 'Input', icon: '⬇️' },
        { type: 'customOutput', label: 'Output', icon: '⬆️' }
      ]
    },
    {
      title: 'Processing',
      nodes: [
        { type: 'llm', label: 'LLM', icon: '🤖' },
        { type: 'text', label: 'Text', icon: '📝' },
        { type: 'math', label: 'Math', icon: '🔢' },
        { type: 'dataTransform', label: 'Transform', icon: '🔄' }
      ]
    },
    {
      title: 'Logic & Control',
      nodes: [
        { type: 'conditional', label: 'Conditional', icon: '🔀' },
        { type: 'timer', label: 'Timer', icon: '⏱️' }
      ]
    },
    {
      title: 'Integration',
      nodes: [
        { type: 'webhook', label: 'Webhook', icon: '🌐' }
      ]
    }
  ];

  return (
    <div style={{
      backgroundColor: '#ffffff',
      width: '100%',
      borderBottom: '1px solid #e2e8f0'
    }}>
      {/* Navigation Tabs */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderBottom: '1px solid #e2e8f0',
        backgroundColor: '#f8fafc'
      }}>
        {nodeCategories.map((category, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            style={{
              padding: '12px 24px',
              border: 'none',
              backgroundColor: activeTab === index ? '#ffffff' : 'transparent',
              borderBottom: activeTab === index ? '2px solid #8d5af4ff' : '2px solid transparent',
              color: activeTab === index ? '#8d5af4ff' : '#6b7280',
              fontWeight: activeTab === index ? '600' : '500',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              borderRadius: '0'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== index) {
                e.target.style.backgroundColor = '#f1f5f9';
                e.target.style.color = '#475569';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== index) {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#6b7280';
              }
            }}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Node Panel */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '16px 24px',
        backgroundColor: '#ffffff',
        minHeight: '60px',
        overflowX: 'auto',
        overflowY: 'hidden'
      }}>
        <div style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          minWidth: 'max-content'
        }}>
          {nodeCategories[activeTab].nodes.map(node => (
            <DraggableNode
              key={node.type}
              type={node.type}
              label={node.label}
              icon={node.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
};