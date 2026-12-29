import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ALL_CATEGORIES } from 'lib/catalog';
import CategoryFilter from 'ui/CategoryFilter';

const meta: Meta<typeof CategoryFilter> = {
  title: 'UI/CategoryFilter',
  component: CategoryFilter,
  tags: ['autodocs'],
  args: { selected: ALL_CATEGORIES, onSelect: () => undefined },
  render: function InteractiveFilter(args) {
    const [selected, setSelected] = useState(args.selected);
    return <CategoryFilter selected={selected} onSelect={setSelected} />;
  },
};

export default meta;

export const Default: StoryObj<typeof CategoryFilter> = {};
