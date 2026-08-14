import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';
import './components.css';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    label: 'Submit',
    variant: 'primary',
    size: 'md',
  },
};

export const Loading: Story = {
  args: {
    label: 'Submit',
    isLoading: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Submit',
    disabled: true,
  },
};