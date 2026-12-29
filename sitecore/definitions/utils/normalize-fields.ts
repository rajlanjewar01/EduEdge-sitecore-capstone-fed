export type AuthoredValue =
  | string
  | number
  | boolean
  | null
  | AuthoredValue[]
  | { [key: string]: AuthoredValue };

export type AuthoredFields = { [key: string]: AuthoredValue };

export type AuthoredRendering = {
  componentName: string;
  params?: Record<string, string>;
  fields?: AuthoredFields;
};

export type AuthoredPlaceholders = Record<string, AuthoredRendering[]>;

const ITEM_TEMPLATES: Record<string, string> = {
  navLinks: 'NavigationLink',
  features: 'FeatureItem',
  resources: 'LearningResource',
  tags: 'ResourceTag',
  columns: 'FooterColumn',
  links: 'FooterLink',
};

const isObject = (value: AuthoredValue): value is AuthoredFields =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const normalizeListItem = (listName: string, item: AuthoredValue): AuthoredValue => ({
  template: ITEM_TEMPLATES[listName],
  fields: isObject(item) ? normalizeItemFields(item) : { name: item },
});

const normalizeValue = (name: string, value: AuthoredValue): AuthoredValue => {
  if (Array.isArray(value)) return value.map((item) => normalizeListItem(name, item));
  if (name === 'icon' && typeof value === 'string') return { src: value, alt: '' };
  if (isObject(value) && 'url' in value) {
    const { url, ...rest } = value;
    return { href: url, ...rest };
  }
  return value;
};

const normalizeFields = (fields: AuthoredFields): AuthoredFields =>
  Object.fromEntries(
    Object.entries(fields).map(([name, value]) => [name, normalizeValue(name, value)])
  );

const normalizeItemFields = (item: AuthoredFields): AuthoredFields => {
  const { url, ctaUrl, ctaText, ...fields } = item;

  if (ctaUrl !== undefined) {
    fields.ctaLink = { href: ctaUrl, text: ctaText ?? '' };
  }

  if (url !== undefined) {
    const { title, text, ...rest } = fields;
    return normalizeFields({ ...rest, link: { href: url, text: text ?? title ?? '' } });
  }

  return normalizeFields(fields);
};

export const normalizePlaceholders = (placeholders: AuthoredPlaceholders): AuthoredPlaceholders =>
  Object.fromEntries(
    Object.entries(placeholders).map(([name, renderings]) => [
      name,
      renderings.map((rendering) => ({
        ...rendering,
        ...(rendering.fields && { fields: normalizeFields(rendering.fields) }),
      })),
    ])
  );
