// webhookNode.js - HTTP Webhook node

import { BaseNode, createNodeConfig } from './BaseNode';

const webhookNodeConfig = createNodeConfig({
  title: 'Webhook',
  description: 'Send HTTP requests to external APIs',
  icon: '🌐',
  width: 260,
  height: 200,
  inputs: [{ id: 'payload' }],
  outputs: [
    { id: 'response' },
    { id: 'error' }
  ],
  fields: [
    {
      name: 'method',
      type: 'select',
      label: 'HTTP Method',
      defaultValue: 'POST',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' },
        { value: 'PATCH', label: 'PATCH' }
      ]
    },
    {
      name: 'url',
      type: 'text',
      label: 'URL',
      placeholder: 'https://api.example.com/webhook'
    },
    {
      name: 'headers',
      type: 'textarea',
      label: 'Headers (JSON)',
      placeholder: '{"Content-Type": "application/json"}',
      style: { height: '60px' }
    },
    {
      name: 'timeout',
      type: 'number',
      label: 'Timeout (seconds)',
      defaultValue: '30',
      min: '1',
      max: '300'
    }
  ],
  style: {
    backgroundColor: '#ffffff',
    borderColor: '#8d5af4ff'
  }
});

export const WebhookNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} nodeConfig={webhookNodeConfig} />;
};