import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './button.react';

const meta = {
  title: 'Button/React',
  component: Button,
  args: {
    children: 'Button',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
};

export const Pill: Story = {
  args: {
    shape: 'pill',
  },
};
