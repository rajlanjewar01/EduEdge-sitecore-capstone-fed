import { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import InteractiveResourceCatalog from 'components/InteractiveResourceCatalog';
import { getComponentProps } from '../route-data';

const args = getComponentProps<ComponentProps<typeof InteractiveResourceCatalog>>(
  'InteractiveResourceCatalog'
);

const meta: Meta<typeof InteractiveResourceCatalog> = {
  title: 'Components/InteractiveResourceCatalog',
  component: InteractiveResourceCatalog,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args,
};

export default meta;
type Story = StoryObj<typeof InteractiveResourceCatalog>;

export const Default: Story = {};

export const PreselectedCategory: Story = {
  args: { params: { ...args.params, defaultCategory: 'TypeScript' } },
};

export const NoResults: Story = {
  args: { params: { ...args.params, defaultCategory: 'DevOps' } },
};

export const WithSearchFromUrl: Story = {
  parameters: { nextjs: { router: { query: { q: 'graphql' } } } },
};

export const ReadOnly: Story = {
  args: { params: { ...args.params, enableFiltering: 'false', enableBookmarking: 'false' } },
};
