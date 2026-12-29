import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Button from 'ui/Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { children: 'Get Started' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'outline', 'inverse'] },
    size: { control: 'select', options: ['sm', 'md'] },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: 'primary' } };

export const Outline: Story = { args: { variant: 'outline' } };

export const Inverse: Story = {
  args: { variant: 'inverse' },
  decorators: [
    (Story) => (
      <div className="bg-navy-900 p-8">
        <Story />
      </div>
    ),
  ],
};

export const Small: Story = { args: { size: 'sm' } };
