import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LearningResource } from 'lib/catalog';
import ResourceCard from 'ui/ResourceCard';
import { getComponentProps } from '../route-data';

const { resources } = getComponentProps<{ fields: { resources: LearningResource[] } }>(
  'InteractiveResourceCatalog'
).fields;
const [featuredResource, , standardResource] = resources;

const meta: Meta<typeof ResourceCard> = {
  title: 'UI/ResourceCard',
  component: ResourceCard,
  tags: ['autodocs'],
  args: { resource: standardResource, onToggleBookmark: () => undefined },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ResourceCard>;

export const Default: Story = {};

export const Featured: Story = { args: { resource: featuredResource } };

export const Bookmarked: Story = { args: { isBookmarked: true } };

export const WithoutBookmarking: Story = { args: { onToggleBookmark: undefined } };
