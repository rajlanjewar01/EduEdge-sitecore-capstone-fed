import {
  ComponentFields,
  ComponentRendering,
  LayoutServiceData,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { load } from 'js-yaml';
import dictionaryYaml from '../../data/dictionary/en.yml?raw';
import routeYaml from '../../data/routes/en.yml?raw';
import {
  AuthoredFields,
  AuthoredPlaceholders,
  AuthoredRendering,
  AuthoredValue,
  normalizePlaceholders,
} from '../../sitecore/definitions/utils/normalize-fields';

const route = load(routeYaml) as { placeholders: AuthoredPlaceholders };
const renderings = Object.values(normalizePlaceholders(route.placeholders)).flat();

export const dictionary = load(dictionaryYaml) as Record<string, string>;

const toLayoutField = (value: AuthoredValue): unknown =>
  Array.isArray(value)
    ? value.map((item) => ({ fields: toLayoutFields((item as { fields: AuthoredFields }).fields) }))
    : { value };

const toLayoutFields = (fields: AuthoredFields = {}): ComponentFields =>
  Object.fromEntries(
    Object.entries(fields).map(([name, value]) => [name, toLayoutField(value)])
  ) as ComponentFields;

const toLayoutRendering = ({
  componentName,
  params = {},
  fields,
}: AuthoredRendering): ComponentRendering => ({
  uid: componentName,
  componentName,
  dataSource: 'storybook',
  params,
  fields: toLayoutFields(fields),
});

export const layoutData: LayoutServiceData = {
  sitecore: {
    context: { pageEditing: false, language: 'en' },
    route: { name: 'home', placeholders: {} },
  },
};

export const getComponentProps = <TProps>(componentName: string): TProps => {
  const authored = renderings.find((rendering) => rendering.componentName === componentName);

  if (!authored) throw new Error(`${componentName} is not used in data/routes/en.yml`);

  const rendering = toLayoutRendering(authored);
  return { rendering, params: rendering.params, fields: rendering.fields } as TProps;
};
