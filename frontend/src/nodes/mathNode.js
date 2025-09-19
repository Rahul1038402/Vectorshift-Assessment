import { BaseNode, createNodeConfig } from './BaseNode';

const mathNodeConfig = createNodeConfig({
  title: 'Math',
  description: 'Perform mathematical operations',
  icon: '🔢',
  width: 200,
  height: 140,
  inputs: [
    { id: 'a' },
    { id: 'b' }
  ],
  outputs: [{ id: 'result' }],
  fields: [
    {
      name: 'operation',
      type: 'select',
      label: 'Operation',
      defaultValue: 'add',
      options: [
        { value: 'add', label: 'Add (+)' },
        { value: 'subtract', label: 'Subtract (-)' },
        { value: 'multiply', label: 'Multiply (×)' },
        { value: 'divide', label: 'Divide (÷)' },
        { value: 'power', label: 'Power (^)' },
        { value: 'modulo', label: 'Modulo (%)' }
      ]
    }
  ],
  style: {
    backgroundColor: '#ffffff',
    borderColor: '#8d5af4ff'
  }
});

export const MathNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} nodeConfig={mathNodeConfig} />;
};