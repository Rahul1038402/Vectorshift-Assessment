// conditionalNode.js

import { BaseNode, createNodeConfig } from './BaseNode';

const conditionalNodeConfig = createNodeConfig({
  title: 'Conditional',
  description: 'Route data based on conditions',
  icon: '🔀',
  width: 220,
  height: 160,
  inputs: [
    { id: 'condition' },
    { id: 'input' }
  ],
  outputs: [
    { id: 'true' },
    { id: 'false' }
  ],
  fields: [
    {
      name: 'operator',
      type: 'select',
      label: 'Operator',
      defaultValue: 'equals',
      options: [
        { value: 'equals', label: 'Equals (==)' },
        { value: 'not_equals', label: 'Not Equals (!=)' },
        { value: 'greater_than', label: 'Greater Than (>)' },
        { value: 'less_than', label: 'Less Than (<)' },
        { value: 'contains', label: 'Contains' },
        { value: 'starts_with', label: 'Starts With' }
      ]
    },
    {
      name: 'compareValue',
      type: 'text',
      label: 'Compare Value',
      placeholder: 'Value to compare against'
    }
  ],
  style: {
    backgroundColor: '#ffffff',
    borderColor: '#8d5af4ff'
  }
});

export const ConditionalNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} nodeConfig={conditionalNodeConfig} />;
};