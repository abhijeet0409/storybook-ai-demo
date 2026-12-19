import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { Input } from './Input';
import './components.css';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Email',
    value: 'abhijeet@example.com',
  },
};

export const Required: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    required: true,
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: /Email/ });
    await expect(input).toBeRequired();
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    value: 'abhijeet@example',
    error: 'Please enter a valid email address',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await expect(input).toHaveAccessibleDescription('Please enter a valid email address');
  },
};

export const RequiredWithError: Story = {
  args: {
    label: 'Email',
    required: true,
    error: 'Email is required',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Email',
    value: 'abhijeet@example.com',
    disabled: true,
  },
};
