import { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import NavigationBar from 'components/NavigationBar';
import { getComponentProps } from '../route-data';

const args = getComponentProps<ComponentProps<typeof NavigationBar>>('NavigationBar');

const meta: Meta<typeof NavigationBar> = {
  title: 'Components/NavigationBar',
  component: NavigationBar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args,
};

export default meta;
type Story = StoryObj<typeof NavigationBar>;

export const Default: Story = {};

export const WithoutLanguageSwitcher: Story = {
  args: { fields: { ...args.fields, allowLanguageSwitching: { value: false } } },
};
