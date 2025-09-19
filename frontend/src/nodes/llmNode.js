// llmNode.js - Updated with abstraction
import { BaseNode, createNodeConfig } from './BaseNode';

const llmNodeConfig = createNodeConfig({
  title: 'LLM',
  description: 'Large Language Model processor',
  icon: '🤖',
  width: 240,
  height: 100,
  inputs: [
    { id: 'system' },
    { id: 'prompt' }
  ],
  outputs: [{ id: 'response' }],
  fields: [
    {
      name: 'model',
      type: 'select',
      label: 'Model',
      defaultValue: 'gpt-3.5-turbo',
      options: [
        { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
        { value: 'gpt-4', label: 'GPT-4' },
        { value: 'claude-3', label: 'Claude 3' },
        { value: 'llama-2', label: 'Llama 2' }
      ]
    }
  ],
  style: {
    backgroundColor: '#ffffff',
    borderColor: '#8d5af4ff'
  }
});

export const LLMNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} nodeConfig={llmNodeConfig} />;
};