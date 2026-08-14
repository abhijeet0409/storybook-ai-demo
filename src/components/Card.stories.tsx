import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import './components.css';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'Project Alpha',
    description: 'Track sprint progress and manage your team\u2019s tasks in one place.',
  },
};

export const WithDescription: Story = {
  args: {
    title: 'Quarterly Report',
    description:
      'A comprehensive breakdown of Q3 performance metrics, including revenue growth, user acquisition trends, and operational efficiency improvements.',
  },
};

export const WithImage: Story = {
  args: {
    title: 'Product Launch',
    description: 'Introducing our redesigned dashboard experience.',
    imageUrl: 'https://picsum.photos/400/240',
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Draft Document',
  },
};

export const Loading: Story = {
  args: {
    title: 'Project Alpha',
    isLoading: true,
  },
};

export const Empty: Story = {
  args: {
    title: 'Project Alpha',
    isEmpty: true,
  },
};
