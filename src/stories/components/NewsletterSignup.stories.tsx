import { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import NewsletterSignup from 'components/NewsletterSignup';
import { getComponentProps } from '../route-data';

const args = getComponentProps<ComponentProps<typeof NewsletterSignup>>('NewsletterSignup');

const meta: Meta<typeof NewsletterSignup> = {
  title: 'Components/NewsletterSignup',
  component: NewsletterSignup,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args,
};

export default meta;
type Story = StoryObj<typeof NewsletterSignup>;

export const Default: Story = {};
