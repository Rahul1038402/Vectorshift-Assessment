// timerNode.js
import { BaseNode, createNodeConfig } from './BaseNode';

const timerNodeConfig = createNodeConfig({
  title: 'Timer',
  description: 'Add delays to pipeline execution',
  icon: '⏱️',
  width: 200,
  height: 120,
  inputs: [{ id: 'trigger' }],
  outputs: [{ id: 'output' }],
  fields: [
    {
      name: 'delay',
      type: 'number',
      label: 'Delay (seconds)',
      defaultValue: '1',
      min: '0',
      step: '0.1'
    },
    {
      name: 'unit',
      type: 'select',
      label: 'Unit',
      defaultValue: 'seconds',
      options: [
        { value: 'milliseconds', label: 'Milliseconds' },
        { value: 'seconds', label: 'Seconds' },
        { value: 'minutes', label: 'Minutes' }
      ]
    }
  ],
  style: {
    backgroundColor: '#ffffff',
    borderColor: '#8d5af4ff'
  }
});

export const TimerNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} nodeConfig={timerNodeConfig} />;
};
