import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import SearchInput from 'ui/SearchInput';

const meta: Meta<typeof SearchInput> = {
  title: 'UI/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
  args: { label: 'Search courses, tags, or skills...' },
};

export default meta;
type Story = StoryObj<typeof SearchInput>;

export const Empty: Story = {};

export const WithValue: Story = { args: { defaultValue: 'GraphQL' } };
