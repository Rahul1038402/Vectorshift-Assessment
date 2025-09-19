import { BaseNode, createNodeConfig } from './BaseNode';

const outputNodeConfig = createNodeConfig({
  title: 'Output',
  description: 'Data output node',
  icon: '📤',
  width: 220,
  height: 120,
  inputs: [{ id: 'value' }],
  fields: [
    {
      name: 'outputName',
      type: 'text',
      label: 'Name',
      defaultValue: 'output_',
      placeholder: 'Enter output name'
    },
    {
      name: 'outputType',
      type: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' },
        { value: 'File', label: 'File' },
        { value: 'JSON', label: 'JSON' }
      ]
    }
  ],
  style: {
    backgroundColor: '#ffffff',
    borderColor: '#8d5af4ff'
  }
});

export const OutputNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} nodeConfig={outputNodeConfig} />;
};