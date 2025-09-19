// inputNode.js

import { BaseNode, createNodeConfig } from './BaseNode';

const inputNodeConfig = createNodeConfig({
  title: 'Input',
  description: 'Data input node',
  icon: '📥',
  width: 220,
  height: 120,
  outputs: [{ id: 'value' }],
  fields: [
    {
      name: 'inputName',
      type: 'text',
      label: 'Name',
      defaultValue: 'input_',
      placeholder: 'Enter input name'
    },
    {
      name: 'inputType',
      type: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
        { value: 'Number', label: 'Number' },
        { value: 'Boolean', label: 'Boolean' }
      ]
    }
  ],
  style: {
    backgroundColor: '#ffffff',
    borderColor: '#8d5af4ff'
  }
});

export const InputNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} nodeConfig={inputNodeConfig} />;
};