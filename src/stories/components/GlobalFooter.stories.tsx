import { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import GlobalFooter from 'components/GlobalFooter';
import { getComponentProps } from '../route-data';

const args = getComponentProps<ComponentProps<typeof GlobalFooter>>('GlobalFooter');

const meta: Meta<typeof GlobalFooter> = {
  title: 'Components/GlobalFooter',
  component: GlobalFooter,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args,
};

export default meta;
type Story = StoryObj<typeof GlobalFooter>;

export const Default: Story = {};
