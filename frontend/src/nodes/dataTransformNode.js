// dataTransformNode.js
import { BaseNode, createNodeConfig } from './BaseNode';

const dataTransformNodeConfig = createNodeConfig({
  title: 'Transform',
  description: 'Transform and filter data',
  icon: '🔄',
  width: 240,
  height: 180,
  inputs: [{ id: 'input' }],
  outputs: [{ id: 'output' }],
  fields: [
    {
      name: 'transformType',
      type: 'select',
      label: 'Transform Type',
      defaultValue: 'uppercase',
      options: [
        { value: 'uppercase', label: 'To Uppercase' },
        { value: 'lowercase', label: 'To Lowercase' },
        { value: 'trim', label: 'Trim Whitespace' },
        { value: 'reverse', label: 'Reverse Text' },
        { value: 'length', label: 'Get Length' },
        { value: 'split', label: 'Split Text' },
        { value: 'replace', label: 'Replace Text' }
      ]
    },
    {
      name: 'separator',
      type: 'text',
      label: 'Separator (for split)',
      placeholder: 'e.g., comma, space',
      defaultValue: ','
    },
    {
      name: 'replaceFrom',
      type: 'text',
      label: 'Replace From',
      placeholder: 'Text to replace'
    },
    {
      name: 'replaceTo',
      type: 'text',
      label: 'Replace To',
      placeholder: 'Replacement text'
    }
  ],
  style: {
    backgroundColor: '#ffffff',
    borderColor: '#8d5af4ff'
  }
});

export const DataTransformNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} nodeConfig={dataTransformNodeConfig} />;
};