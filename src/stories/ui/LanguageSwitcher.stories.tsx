import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import LanguageSwitcher from 'ui/LanguageSwitcher';

const meta: Meta<typeof LanguageSwitcher> = {
  title: 'UI/LanguageSwitcher',
  component: LanguageSwitcher,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof LanguageSwitcher>;

export const English: Story = {};

export const Spanish: Story = { parameters: { nextjs: { router: { locale: 'es' } } } };
