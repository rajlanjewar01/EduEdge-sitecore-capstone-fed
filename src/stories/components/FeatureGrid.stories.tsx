import { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import FeatureGrid from 'components/FeatureGrid';
import { getComponentProps } from '../route-data';

const args = getComponentProps<ComponentProps<typeof FeatureGrid>>('FeatureGrid');

const meta: Meta<typeof FeatureGrid> = {
  title: 'Components/FeatureGrid',
  component: FeatureGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args,
};

export default meta;
type Story = StoryObj<typeof FeatureGrid>;

export const Default: Story = {};

export const DarkTheme: Story = {
  args: { params: { ...args.params, theme: 'Dark' } },
};

export const TwoColumns: Story = {
  args: { params: { ...args.params, columns: '2' } },
};
