import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Tag from 'ui/Tag';

const meta: Meta<typeof Tag> = {
  title: 'UI/Tag',
  component: Tag,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { children: 'Next.js' },
};

export default meta;

export const Default: StoryObj<typeof Tag> = {};
