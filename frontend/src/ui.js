// ui.js

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { MathNode } from './nodes/mathNode';
import { ConditionalNode } from './nodes/conditionalNode';
import { TimerNode } from './nodes/timerNode';
import { DataTransformNode } from './nodes/dataTransformNode';
import { WebhookNode } from './nodes/webhookNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  math: MathNode,
  conditional: ConditionalNode,
  timer: TimerNode,
  dataTransform: DataTransformNode,
  webhook: WebhookNode,
};

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const getNodeID = useStore((state) => state.getNodeID);
    const addNode = useStore((state) => state.addNode);
    const onNodesChange = useStore((state) => state.onNodesChange);
    const onEdgesChange = useStore((state) => state.onEdgesChange);
    const onConnect = useStore((state) => state.onConnect);
    
    const updateNodeField = useStore((state) => state.updateNodeField);

    const getInitNodeData = useCallback((nodeID, type) => {
      let nodeData = { 
        id: nodeID, 
        nodeType: `${type}`,
        onFieldUpdate: (nodeId, fieldName, fieldValue) => {
          updateNodeField(nodeId, fieldName, fieldValue);
        }
      };
      return nodeData;
    }, [updateNodeField]);

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, getNodeID, addNode, getInitNodeData]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <div ref={reactFlowWrapper} style={{
          width: '100%', 
          height: '100%',
          backgroundColor: '#fafafa'
        }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                connectionLineStyle={{ 
                  strokeWidth: 2, 
                  stroke: '#3b82f6' 
                }}
                defaultEdgeOptions={{
                  type: 'smoothstep',
                  animated: true,
                  style: { strokeWidth: 2, stroke: '#3b82f6' }
                }}
            >
                <Background 
                  color="#e2e8f0" 
                  gap={gridSize} 
                  size={1}
                  variant="dots"
                />
                <Controls 
                  style={{
                    button: {
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      color: '#374151'
                    }
                  }}
                />
                <MiniMap 
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}
                  maskColor="rgba(0, 0, 0, 0.1)"
                />
            </ReactFlow>
        </div>
    )
}