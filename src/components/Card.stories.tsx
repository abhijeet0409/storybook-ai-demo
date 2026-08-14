import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'React Component Library',
    description: 'Reusable components documented with Storybook.',
  },
};

export const WithImage: Story = {
  args: {
    title: 'Frontend Development',
    description: 'Build scalable and reusable user interfaces.',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
  },
};

export const LongDescription: Story = {
  args: {
    title: 'AI-Powered Documentation',
    description:
      'Use AI to automatically generate Storybook stories, cover component variations and edge states, and create documentation that helps developers understand how components should be used.',
  },
};

export const Loading: Story = {
  args: {
    title: 'Loading content',
    isLoading: true,
  },
};

export const Empty: Story = {
  args: {
    title: 'No results',
    isEmpty: true,
  },
};