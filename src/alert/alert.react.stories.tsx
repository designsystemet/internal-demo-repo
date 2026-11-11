import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from './alert.react';

const meta = {
  title: 'Alert/React',
  component: Alert,
  args: {
    children: 'You can apply until 1 December.',
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Warning: Story = {
  args: {
    'data-color': 'warning',
    children: 'The service is down for maintenance tonight.',
  },
};
