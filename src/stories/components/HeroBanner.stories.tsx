import { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import HeroBanner from 'components/HeroBanner';
import { getComponentProps } from '../route-data';

const args = getComponentProps<ComponentProps<typeof HeroBanner>>('HeroBanner');

const meta: Meta<typeof HeroBanner> = {
  title: 'Components/HeroBanner',
  component: HeroBanner,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args,
};

export default meta;
type Story = StoryObj<typeof HeroBanner>;

export const Default: Story = {};

export const SingleCallToAction: Story = {
  args: { fields: { ...args.fields, secondaryCta: { value: {} } } },
};
