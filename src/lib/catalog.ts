import { Field, LinkField } from '@sitecore-jss/sitecore-jss-nextjs';
import { SitecoreItem, getListItems } from 'lib/sitecore-fields';

export type LearningResource = SitecoreItem<{
  id: Field<string>;
  title: Field<string>;
  rating: Field<string>;
  tags: SitecoreItem<{ name: Field<string> }>[];
  authorName: Field<string>;
  ctaLink: LinkField;
  isFeatured: Field<boolean>;
}>;

export const ALL_CATEGORIES = 'All';

const CATEGORY_TAGS: Record<string, string[]> = {
  'React & Next.js': ['React', 'Next.js'],
  'Headless CMS': ['Headless', 'GraphQL'],
  'Sitecore JSS': ['Sitecore JSS', 'JSS', 'Sitecore'],
  TypeScript: ['TypeScript'],
  DevOps: ['DevOps'],
};

export const CATEGORIES = [ALL_CATEGORIES, ...Object.keys(CATEGORY_TAGS)];

const TAG_ICONS: [tag: string, icon: string][] = [
  ['Next.js', 'nextjs'],
  ['GraphQL', 'graphql'],
  ['TypeScript', 'typescript'],
  ['React', 'react'],
  ['Sitecore', 'sitecore'],
  ['Sitecore JSS', 'sitecore'],
  ['JSS', 'sitecore'],
];

export const getTagNames = (resource: LearningResource): string[] =>
  getListItems(resource.fields.tags).map(({ fields }) => fields.name.value);

export const getTopicIcon = (tags: string[]): string => {
  const icon = TAG_ICONS.find(([tag]) => tags.includes(tag))?.[1] ?? 'default';
  return `/icons/topics/${icon}.svg`;
};

export const filterResources = (
  resources: LearningResource[],
  query: string,
  category: string
): LearningResource[] => {
  const words = query.toLowerCase().trim().split(/\s+/);

  return resources.filter((resource) => {
    const { title, authorName } = resource.fields;
    const tags = getTagNames(resource);
    const text = [title?.value, authorName?.value, ...tags].join(' ').toLowerCase();

    return (
      (category === ALL_CATEGORIES || tags.some((tag) => CATEGORY_TAGS[category]?.includes(tag))) &&
      words.every((word) => text.includes(word))
    );
  });
};
